from typing import Optional, List
from pydantic import BaseModel

class GradeBase(BaseModel):
    level: int
    name: Optional[str] = None

class GradeCreate(GradeBase):
    pass

class Grade(GradeBase):
    id: int
    school_id: int
    class Config:
        from_attributes = True

class SectionBase(BaseModel):
    name: str
    grade_id: int

class SectionCreate(SectionBase):
    pass

class Section(SectionBase):
    id: int
    school_id: int
    class Config:
        from_attributes = True

class SubjectBase(BaseModel):
    name: str
    code: Optional[str] = None

class SubjectCreate(SubjectBase):
    pass

class Subject(SubjectBase):
    id: int
    school_id: int
    class Config:
        from_attributes = True

class SubjectAssignmentCreate(BaseModel):
    teacher_id: int
    subject_id: int
    section_id: int

class SubjectAssignment(SubjectAssignmentCreate):
    id: int
    school_id: int
    class Config:
        from_attributes = True

class HomeroomAssignmentCreate(BaseModel):
    teacher_id: int
    section_id: int

class HomeroomAssignment(HomeroomAssignmentCreate):
    id: int
    school_id: int
    class Config:
        from_attributes = True
