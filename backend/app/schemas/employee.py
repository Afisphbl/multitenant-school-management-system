from typing import Optional
from pydantic import BaseModel, EmailStr
from datetime import date

class TeacherBase(BaseModel):
    full_name: str
    gender: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[EmailStr] = None
    qualification: Optional[str] = None
    employment_type: Optional[str] = None
    salary: Optional[float] = None
    hire_date: Optional[date] = None
    status: Optional[str] = "active"

class TeacherCreate(TeacherBase):
    pass

class TeacherUpdate(TeacherBase):
    full_name: Optional[str] = None

class TeacherInDBBase(TeacherBase):
    id: int
    school_id: int

    class Config:
        from_attributes = True

class Teacher(TeacherInDBBase):
    pass

class StaffBase(BaseModel):
    name: str
    role: Optional[str] = None
    phone: Optional[str] = None
    salary: Optional[float] = None
    employment_date: Optional[date] = None

class StaffCreate(StaffBase):
    pass

class StaffUpdate(StaffBase):
    name: Optional[str] = None

class StaffInDBBase(StaffBase):
    id: int
    school_id: int

    class Config:
        from_attributes = True

class Staff(StaffInDBBase):
    pass
