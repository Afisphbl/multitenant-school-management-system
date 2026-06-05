from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from app.api import deps
from app.core.database import get_db
from app.models.finance_audit import SalaryPayment, AuditLog
from app.models.user import User, UserRole
from app.schemas.finance import SalaryPayment as SalaryPaymentSchema, SalaryPaymentCreate

router = APIRouter()

@router.get("/salaries", response_model=List[SalaryPaymentSchema])
def read_salaries(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(deps.get_current_active_user)
) -> Any:
    query = db.query(SalaryPayment).filter(SalaryPayment.is_deleted == False)
    if current_user.role != UserRole.MINISTRY_ADMIN:
        query = query.filter(SalaryPayment.school_id == current_user.school_id)
    return query.offset(skip).limit(limit).all()

@router.post("/salaries", response_model=SalaryPaymentSchema)
def create_salary_payment(
    *,
    db: Session = Depends(get_db),
    payment_in: SalaryPaymentCreate,
    current_user: User = Depends(deps.RoleChecker([UserRole.SCHOOL_DIRECTOR]))
) -> Any:
    # Tenant validation
    if payment_in.employee_type == "teacher":
        from app.models.employee import Teacher
        emp = db.query(Teacher).filter(Teacher.id == payment_in.employee_id, Teacher.school_id == current_user.school_id).first()
    else:
        from app.models.employee import Staff
        emp = db.query(Staff).filter(Staff.id == payment_in.employee_id, Staff.school_id == current_user.school_id).first()

    if not emp:
        raise HTTPException(status_code=400, detail="Employee not found in your school")

    existing = db.query(SalaryPayment).filter(
        SalaryPayment.employee_id == payment_in.employee_id,
        SalaryPayment.employee_type == payment_in.employee_type,
        SalaryPayment.payment_month == payment_in.payment_month,
        SalaryPayment.school_id == current_user.school_id
    ).first()

    if existing:
        raise HTTPException(status_code=400, detail="Salary already paid for this month")

    payment = SalaryPayment(**payment_in.model_dump(), school_id=current_user.school_id)
    db.add(payment)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=400, detail="Salary payment conflict")

    db.refresh(payment)

    # Audit log
    audit_log = AuditLog(
        user_id=current_user.id,
        action="CREATE_SALARY_PAYMENT",
        resource="salary_payment",
        resource_id=payment.id,
        school_id=current_user.school_id,
        details=f"Recorded salary payment of {payment.amount} for {payment.employee_type} ID {payment.employee_id} (Month: {payment.payment_month})"
    )
    db.add(audit_log)
    db.commit()

    return payment
