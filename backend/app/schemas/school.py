from typing import Optional
from pydantic import BaseModel, EmailStr

class SchoolBase(BaseModel):
    name: str
    code: str
    kebele: Optional[str] = None
    address: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[EmailStr] = None
    director_name: Optional[str] = None
    school_type: Optional[str] = None
    grade_range_from: Optional[int] = None
    grade_range_to: Optional[int] = None

class SchoolCreate(SchoolBase):
    pass

class SchoolUpdate(SchoolBase):
    name: Optional[str] = None
    code: Optional[str] = None

class SchoolInDBBase(SchoolBase):
    id: int

    class Config:
        from_attributes = True

class School(SchoolInDBBase):
    pass
