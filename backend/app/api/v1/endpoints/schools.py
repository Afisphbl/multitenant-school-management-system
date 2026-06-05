from typing import Any, List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api import deps
from app.core.database import get_db
from app.core.security import get_password_hash
from app.models.school import School
from app.models.user import User, UserRole
from app.models.finance_audit import AuditLog
from app.schemas.school import School as SchoolSchema, SchoolCreate, SchoolUpdate
from app.schemas.user import User as UserSchema, UserCreate

router = APIRouter()

@router.get("/", response_model=List[SchoolSchema])
def read_schools(
    db: Session = Depends(get_db),
    skip: int = 0,
    limit: int = 100,
    current_user: User = Depends(deps.RoleChecker([UserRole.MINISTRY_ADMIN]))
) -> Any:
    """
    Retrieve schools.
    """
    schools = db.query(School).filter(School.is_deleted == False).offset(skip).limit(limit).all()
    return schools

@router.post("/", response_model=SchoolSchema)
def create_school(
    *,
    db: Session = Depends(get_db),
    school_in: SchoolCreate,
    current_user: User = Depends(deps.RoleChecker([UserRole.MINISTRY_ADMIN]))
) -> Any:
    """
    Create new school.
    """
    school = db.query(School).filter(School.code == school_in.code).first()
    if school:
        raise HTTPException(
            status_code=400,
            detail="The school with this code already exists in the system.",
        )
    school = School(**school_in.dict())
    db.add(school)
    db.commit()
    db.refresh(school)

    # Audit log
    audit_log = AuditLog(
        user_id=current_user.id,
        action="CREATE_SCHOOL",
        resource="school",
        resource_id=school.id,
        details=f"Created school {school.name} ({school.code})"
    )
    db.add(audit_log)
    db.commit()

    return school

@router.get("/{school_id}", response_model=SchoolSchema)
def read_school_by_id(
    school_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(deps.get_current_active_user)
) -> Any:
    """
    Get a specific school by id.
    """
    school = db.query(School).filter(School.id == school_id, School.is_deleted == False).first()
    if not school:
        raise HTTPException(status_code=404, detail="School not found")

    # Only ministry admin or director of that school can access
    if current_user.role != UserRole.MINISTRY_ADMIN and current_user.school_id != school_id:
        raise HTTPException(status_code=403, detail="Not enough permissions")

    return school

@router.post("/{school_id}/director", response_model=UserSchema)
def create_school_director(
    school_id: int,
    *,
    db: Session = Depends(get_db),
    user_in: UserCreate,
    current_user: User = Depends(deps.RoleChecker([UserRole.MINISTRY_ADMIN]))
) -> Any:
    """
    Create a director for a school.
    """
    school = db.query(School).filter(School.id == school_id).first()
    if not school:
        raise HTTPException(status_code=404, detail="School not found")

    user = db.query(User).filter(User.email == user_in.email).first()
    if user:
        raise HTTPException(status_code=400, detail="User with this email already exists")

    user = User(
        email=user_in.email,
        hashed_password=get_password_hash(user_in.password),
        full_name=user_in.full_name,
        role=UserRole.SCHOOL_DIRECTOR,
        school_id=school_id
    )
    db.add(user)
    db.commit()
    db.refresh(user)
    return user
