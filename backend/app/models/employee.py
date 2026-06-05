from sqlalchemy import Column, Integer, String, Date, Float, ForeignKey
from sqlalchemy.orm import relationship
from app.core.database import Base
from app.models.base import TimestampMixin, SoftDeleteMixin, TenantMixin

class Teacher(Base, TimestampMixin, SoftDeleteMixin, TenantMixin):
    __tablename__ = "teachers"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String, nullable=False)
    gender = Column(String)
    phone = Column(String)
    email = Column(String)
    qualification = Column(String)
    employment_type = Column(String)
    salary = Column(Float)
    hire_date = Column(Date)
    status = Column(String) # Active, Inactive, etc.

    school = relationship("School", back_populates="teachers")
    subject_assignments = relationship("SubjectAssignment", back_populates="teacher")
    homeroom_assignments = relationship("HomeroomAssignment", back_populates="teacher")

class Staff(Base, TimestampMixin, SoftDeleteMixin, TenantMixin):
    __tablename__ = "staff"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    role = Column(String)
    phone = Column(String)
    salary = Column(Float)
    employment_date = Column(Date)

    school = relationship("School", back_populates="staff")
