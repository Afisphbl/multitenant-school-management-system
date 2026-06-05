from sqlalchemy import Column, Integer, String, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base
from app.models.base import TimestampMixin, SoftDeleteMixin, TenantMixin

class Grade(Base, TimestampMixin, SoftDeleteMixin, TenantMixin):
    __tablename__ = "grades"

    id = Column(Integer, primary_key=True, index=True)
    level = Column(Integer, nullable=False) # e.g., 1, 2, 3...
    name = Column(String) # e.g., "Grade 1"

    school = relationship("School", back_populates="grades")
    sections = relationship("Section", back_populates="grade")

class Section(Base, TimestampMixin, SoftDeleteMixin, TenantMixin):
    __tablename__ = "sections"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False) # e.g., "A", "B"
    grade_id = Column(Integer, ForeignKey("grades.id"), nullable=False)

    school = relationship("School", back_populates="sections")
    grade = relationship("Grade", back_populates="sections")
    subject_assignments = relationship("SubjectAssignment", back_populates="section")
    homeroom_assignment = relationship("HomeroomAssignment", back_populates="section", uselist=False)

class Subject(Base, TimestampMixin, SoftDeleteMixin, TenantMixin):
    __tablename__ = "subjects"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    code = Column(String)

    school = relationship("School", back_populates="subjects")
    subject_assignments = relationship("SubjectAssignment", back_populates="subject")
