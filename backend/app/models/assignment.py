from sqlalchemy import Column, Integer, ForeignKey, UniqueConstraint
from sqlalchemy.orm import relationship
from app.core.database import Base
from app.models.base import TimestampMixin, SoftDeleteMixin, TenantMixin

class SubjectAssignment(Base, TimestampMixin, SoftDeleteMixin, TenantMixin):
    __tablename__ = "subject_assignments"

    id = Column(Integer, primary_key=True, index=True)
    teacher_id = Column(Integer, ForeignKey("teachers.id"), nullable=False)
    subject_id = Column(Integer, ForeignKey("subjects.id"), nullable=False)
    section_id = Column(Integer, ForeignKey("sections.id"), nullable=False)

    teacher = relationship("Teacher", back_populates="subject_assignments")
    subject = relationship("Subject", back_populates="subject_assignments")
    section = relationship("Section", back_populates="subject_assignments")

class HomeroomAssignment(Base, TimestampMixin, SoftDeleteMixin, TenantMixin):
    __tablename__ = "homeroom_assignments"

    id = Column(Integer, primary_key=True, index=True)
    teacher_id = Column(Integer, ForeignKey("teachers.id"), nullable=False)
    section_id = Column(Integer, ForeignKey("sections.id"), nullable=False, unique=True) # One homeroom teacher per section

    teacher = relationship("Teacher", back_populates="homeroom_assignments")
    section = relationship("Section", back_populates="homeroom_assignment")
