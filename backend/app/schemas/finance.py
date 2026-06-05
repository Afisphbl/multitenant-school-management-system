from typing import Optional
from pydantic import BaseModel
from datetime import date

class SalaryPaymentBase(BaseModel):
    employee_id: int
    employee_type: str # "teacher" or "staff"
    amount: float
    payment_month: str
    payment_date: date
    status: Optional[str] = "paid"

class SalaryPaymentCreate(SalaryPaymentBase):
    pass

class SalaryPayment(SalaryPaymentBase):
    id: int
    school_id: int
    class Config:
        from_attributes = True
