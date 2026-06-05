from typing import Any
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.api import deps
from app.core.database import get_db
from app.models.school import School
from app.models.employee import Teacher, Staff
from app.models.academic import Section
from app.models.finance_audit import SalaryPayment, AuditLog
from app.models.user import User, UserRole

router = APIRouter()

@router.get("/ministry-dashboard")
def get_ministry_dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.RoleChecker([UserRole.MINISTRY_ADMIN]))
) -> Any:
    total_schools = db.query(School).filter(School.is_deleted == False).count()
    total_teachers = db.query(Teacher).filter(Teacher.is_deleted == False).count()
    total_staff = db.query(Staff).filter(Staff.is_deleted == False).count()
    total_classes = db.query(Section).filter(Section.is_deleted == False).count()

    recent_schools = db.query(School).filter(School.is_deleted == False).order_by(School.created_at.desc()).limit(5).all()

    # Manually convert school objects to dict for serialization
    schools_data = []
    for s in recent_schools:
        schools_data.append({
            "id": s.id,
            "name": s.name,
            "code": s.code,
            "school_type": s.school_type
        })

    return {
        "total_schools": total_schools,
        "total_teachers": total_teachers,
        "total_staff": total_staff,
        "total_classes": total_classes,
        "recent_schools": schools_data
    }

@router.get("/school-dashboard")
def get_school_dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.RoleChecker([UserRole.SCHOOL_DIRECTOR]))
) -> Any:
    school_id = current_user.school_id

    total_teachers = db.query(Teacher).filter(Teacher.school_id == school_id, Teacher.is_deleted == False).count()
    total_staff = db.query(Staff).filter(Staff.school_id == school_id, Staff.is_deleted == False).count()
    total_sections = db.query(Section).filter(Section.school_id == school_id, Section.is_deleted == False).count()

    # Simple logic for pending salary payments (could be more complex)
    # E.g., teachers who haven't been paid for current month
    from datetime import datetime
    current_month = datetime.now().strftime("%Y-%m")
    paid_teacher_ids = db.query(SalaryPayment.employee_id).filter(
        SalaryPayment.school_id == school_id,
        SalaryPayment.payment_month == current_month,
        SalaryPayment.employee_type == "teacher"
    ).all()
    paid_teacher_ids = [r[0] for r in paid_teacher_ids]

    pending_salaries_count = db.query(Teacher).filter(
        Teacher.school_id == school_id,
        Teacher.is_deleted == False,
        ~Teacher.id.in_(paid_teacher_ids)
    ).count()

    return {
        "total_teachers": total_teachers,
        "total_staff": total_staff,
        "total_sections": total_sections,
        "pending_salary_payments_count": pending_salaries_count,
        "current_month": current_month
    }

@router.get("/audit-logs")
def get_audit_logs(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(deps.RoleChecker([UserRole.MINISTRY_ADMIN]))
) -> Any:
    return db.query(AuditLog).order_by(AuditLog.created_at.desc()).offset(skip).limit(limit).all()
