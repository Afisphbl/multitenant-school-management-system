from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, Enum
from sqlalchemy.orm import relationship
from app.core.database import Base
from app.models.base import TimestampMixin, SoftDeleteMixin
import enum

class UserRole(str, enum.Enum):
    MINISTRY_ADMIN = "ministry_admin"
    SCHOOL_DIRECTOR = "school_director"

class User(Base, TimestampMixin, SoftDeleteMixin):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String)
    role = Column(String, nullable=False) # UserRole
    is_active = Column(Boolean, default=True)

    school_id = Column(Integer, ForeignKey("schools.id"), nullable=True) # Null for ministry admin

    school = relationship("School", back_populates="users")
