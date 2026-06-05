from sqlalchemy import Column, Integer, String, Date, Float, ForeignKey, UniqueConstraint
from sqlalchemy.orm import relationship
from app.core.database import Base
from app.models.base import TimestampMixin, SoftDeleteMixin, TenantMixin

class SalaryPayment(Base, TimestampMixin, SoftDeleteMixin, TenantMixin):
    __tablename__ = "salary_payments"

    id = Column(Integer, primary_key=True, index=True)
    employee_id = Column(Integer, nullable=False) # Can be teacher or staff ID
    employee_type = Column(String, nullable=False) # "teacher" or "staff"
    amount = Column(Float, nullable=False)
    payment_month = Column(String, nullable=False) # e.g., "2023-10"
    payment_date = Column(Date, nullable=False)
    status = Column(String) # Paid, Pending, etc.

    __table_args__ = (
        UniqueConstraint('employee_id', 'employee_type', 'payment_month', name='_employee_month_uc'),
    )

class AuditLog(Base, TimestampMixin, TenantMixin):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    action = Column(String, nullable=False)
    resource = Column(String)
    resource_id = Column(Integer)
    details = Column(String)

    # Override school_id from TenantMixin to be nullable for Ministry actions
    school_id = Column(Integer, ForeignKey("schools.id"), nullable=True)
