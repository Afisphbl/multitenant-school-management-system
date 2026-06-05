from sqlalchemy import Column, Integer, String, Enum
from sqlalchemy.orm import relationship
from app.core.database import Base
from app.models.base import TimestampMixin, SoftDeleteMixin
import enum

class SchoolType(str, enum.Enum):
    PRIMARY = "primary"
    SECONDARY = "secondary"
    PREPARATORY = "preparatory"
    GENERAL = "general"

class School(Base, TimestampMixin, SoftDeleteMixin):
    __tablename__ = "schools"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    code = Column(String, unique=True, index=True, nullable=False)
    kebele = Column(String)
    address = Column(String)
    phone = Column(String)
    email = Column(String)
    director_name = Column(String)
    school_type = Column(String) # Can use Enum if preferred
    grade_range_from = Column(Integer)
    grade_range_to = Column(Integer)

    users = relationship("User", back_populates="school")
    teachers = relationship("Teacher", back_populates="school")
    staff = relationship("Staff", back_populates="school")
    grades = relationship("Grade", back_populates="school")
    sections = relationship("Section", back_populates="school")
    subjects = relationship("Subject", back_populates="school")
