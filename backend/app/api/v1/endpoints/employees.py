from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api import deps
from app.core.database import get_db
from app.models.employee import Teacher, Staff
from app.models.finance_audit import AuditLog
from app.models.user import User, UserRole
from app.schemas.employee import Teacher as TeacherSchema, TeacherCreate, Staff as StaffSchema, StaffCreate

router = APIRouter()

@router.get("/teachers", response_model=List[TeacherSchema])
def read_teachers(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(deps.get_current_active_user)
) -> Any:
    query = db.query(Teacher).filter(Teacher.is_deleted == False)
    if current_user.role != UserRole.MINISTRY_ADMIN:
        query = query.filter(Teacher.school_id == current_user.school_id)
    return query.offset(skip).limit(limit).all()

@router.post("/teachers", response_model=TeacherSchema)
def create_teacher(
    *,
    db: Session = Depends(get_db),
    teacher_in: TeacherCreate,
    current_user: User = Depends(deps.RoleChecker([UserRole.SCHOOL_DIRECTOR]))
) -> Any:
    teacher = Teacher(**teacher_in.model_dump(), school_id=current_user.school_id)
    db.add(teacher)
    db.commit()
    db.refresh(teacher)

    # Audit log
    audit_log = AuditLog(
        user_id=current_user.id,
        action="CREATE_TEACHER",
        resource="teacher",
        resource_id=teacher.id,
        school_id=current_user.school_id,
        details=f"Created teacher {teacher.full_name}"
    )
    db.add(audit_log)
    db.commit()

    return teacher

@router.get("/staff", response_model=List[StaffSchema])
def read_staff(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(deps.get_current_active_user)
) -> Any:
    query = db.query(Staff).filter(Staff.is_deleted == False)
    if current_user.role != UserRole.MINISTRY_ADMIN:
        query = query.filter(Staff.school_id == current_user.school_id)
    return query.offset(skip).limit(limit).all()

@router.post("/staff", response_model=StaffSchema)
def create_staff(
    *,
    db: Session = Depends(get_db),
    staff_in: StaffCreate,
    current_user: User = Depends(deps.RoleChecker([UserRole.SCHOOL_DIRECTOR]))
) -> Any:
    staff = Staff(**staff_in.model_dump(), school_id=current_user.school_id)
    db.add(staff)
    db.commit()
    db.refresh(staff)

    # Audit log
    audit_log = AuditLog(
        user_id=current_user.id,
        action="CREATE_STAFF",
        resource="staff",
        resource_id=staff.id,
        school_id=current_user.school_id,
        details=f"Created staff member {staff.name}"
    )
    db.add(audit_log)
    db.commit()

    return staff
