import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SalaryPayment } from './entities/finance.entity';

@Injectable()
export class FinanceService {
  constructor(
    @InjectRepository(SalaryPayment)
    private salaryPaymentRepository: Repository<SalaryPayment>,
  ) {}

  async findAllPayments(schoolId: number): Promise<SalaryPayment[]> {
    return this.salaryPaymentRepository.find({ where: { schoolId, isDeleted: false } });
  }

  async createPayment(paymentData: any, schoolId: number): Promise<SalaryPayment> {
    const existing = await this.salaryPaymentRepository.findOne({
      where: {
        employeeId: paymentData.employee_id,
        employeeType: paymentData.employee_type,
        paymentMonth: paymentData.payment_month,
        schoolId,
      },
    });
    if (existing) {
      throw new ConflictException('Salary already paid for this employee this month');
    }
    const payment = this.salaryPaymentRepository.create({
      employeeId: paymentData.employee_id,
      employeeType: paymentData.employee_type,
      amount: paymentData.amount,
      paymentMonth: paymentData.payment_month,
      paymentDate: new Date(),
      status: 'Paid',
      schoolId,
    });
    return this.salaryPaymentRepository.save(payment);
  }
}
