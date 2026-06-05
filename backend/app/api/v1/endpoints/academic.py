from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api import deps
from app.core.database import get_db
from app.models.academic import Grade, Section, Subject
from app.models.assignment import SubjectAssignment, HomeroomAssignment
from app.models.finance_audit import AuditLog
from app.models.user import User, UserRole
from app.schemas import academic as schemas

router = APIRouter()

@router.get("/grades", response_model=List[schemas.Grade])
def read_grades(
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_active_user)
) -> Any:
    query = db.query(Grade).filter(Grade.is_deleted == False)
    if current_user.role != UserRole.MINISTRY_ADMIN:
        query = query.filter(Grade.school_id == current_user.school_id)
    return query.all()

@router.post("/grades", response_model=schemas.Grade)
def create_grade(
    *,
    db: Session = Depends(get_db),
    grade_in: schemas.GradeCreate,
    current_user: User = Depends(deps.RoleChecker([UserRole.SCHOOL_DIRECTOR]))
) -> Any:
    grade = Grade(**grade_in.model_dump(), school_id=current_user.school_id)
    db.add(grade)
    db.commit()
    db.refresh(grade)
    return grade

@router.get("/sections", response_model=List[schemas.Section])
def read_sections(
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_active_user)
) -> Any:
    query = db.query(Section).filter(Section.is_deleted == False)
    if current_user.role != UserRole.MINISTRY_ADMIN:
        query = query.filter(Section.school_id == current_user.school_id)
    return query.all()

@router.post("/sections", response_model=schemas.Section)
def create_section(
    *,
    db: Session = Depends(get_db),
    section_in: schemas.SectionCreate,
    current_user: User = Depends(deps.RoleChecker([UserRole.SCHOOL_DIRECTOR]))
) -> Any:
    grade = db.query(Grade).filter(Grade.id == section_in.grade_id, Grade.school_id == current_user.school_id).first()
    if not grade:
        raise HTTPException(status_code=400, detail="Grade not found in your school")

    section = Section(**section_in.model_dump(), school_id=current_user.school_id)
    db.add(section)
    db.commit()
    db.refresh(section)
    return section

@router.get("/subjects", response_model=List[schemas.Subject])
def read_subjects(
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_active_user)
) -> Any:
    query = db.query(Subject).filter(Subject.is_deleted == False)
    if current_user.role != UserRole.MINISTRY_ADMIN:
        query = query.filter(Subject.school_id == current_user.school_id)
    return query.all()

@router.post("/subjects", response_model=schemas.Subject)
def create_subject(
    *,
    db: Session = Depends(get_db),
    subject_in: schemas.SubjectCreate,
    current_user: User = Depends(deps.RoleChecker([UserRole.SCHOOL_DIRECTOR]))
) -> Any:
    subject = Subject(**subject_in.model_dump(), school_id=current_user.school_id)
    db.add(subject)
    db.commit()
    db.refresh(subject)
    return subject

@router.post("/subject-assignments", response_model=schemas.SubjectAssignment)
def create_subject_assignment(
    *,
    db: Session = Depends(get_db),
    assignment_in: schemas.SubjectAssignmentCreate,
    current_user: User = Depends(deps.RoleChecker([UserRole.SCHOOL_DIRECTOR]))
) -> Any:
    # Tenant validation
    from app.models.employee import Teacher
    teacher = db.query(Teacher).filter(Teacher.id == assignment_in.teacher_id, Teacher.school_id == current_user.school_id).first()
    subject = db.query(Subject).filter(Subject.id == assignment_in.subject_id, Subject.school_id == current_user.school_id).first()
    section = db.query(Section).filter(Section.id == assignment_in.section_id, Section.school_id == current_user.school_id).first()

    if not all([teacher, subject, section]):
        raise HTTPException(status_code=400, detail="Invalid teacher, subject, or section for your school")

    assignment = SubjectAssignment(**assignment_in.model_dump(), school_id=current_user.school_id)
    db.add(assignment)
    db.commit()
    db.refresh(assignment)

    # Audit log
    audit_log = AuditLog(
        user_id=current_user.id,
        action="CREATE_SUBJECT_ASSIGNMENT",
        resource="subject_assignment",
        resource_id=assignment.id,
        school_id=current_user.school_id,
        details=f"Assigned teacher {teacher.full_name} to subject {subject.name} in section {section.name}"
    )
    db.add(audit_log)
    db.commit()

    return assignment

@router.post("/homeroom-assignments", response_model=schemas.HomeroomAssignment)
def create_homeroom_assignment(
    *,
    db: Session = Depends(get_db),
    assignment_in: schemas.HomeroomAssignmentCreate,
    current_user: User = Depends(deps.RoleChecker([UserRole.SCHOOL_DIRECTOR]))
) -> Any:
    # Tenant validation
    from app.models.employee import Teacher
    teacher = db.query(Teacher).filter(Teacher.id == assignment_in.teacher_id, Teacher.school_id == current_user.school_id).first()
    section = db.query(Section).filter(Section.id == assignment_in.section_id, Section.school_id == current_user.school_id).first()

    if not all([teacher, section]):
        raise HTTPException(status_code=400, detail="Invalid teacher or section for your school")

    # One homeroom teacher per section
    existing = db.query(HomeroomAssignment).filter(HomeroomAssignment.section_id == assignment_in.section_id).first()
    if existing:
        raise HTTPException(status_code=400, detail="Section already has a homeroom teacher")

    assignment = HomeroomAssignment(**assignment_in.model_dump(), school_id=current_user.school_id)
    db.add(assignment)
    db.commit()
    db.refresh(assignment)

    # Audit log
    audit_log = AuditLog(
        user_id=current_user.id,
        action="CREATE_HOMEROOM_ASSIGNMENT",
        resource="homeroom_assignment",
        resource_id=assignment.id,
        school_id=current_user.school_id,
        details=f"Assigned homeroom teacher {teacher.full_name} to section {section.name}"
    )
    db.add(audit_log)
    db.commit()

    return assignment
