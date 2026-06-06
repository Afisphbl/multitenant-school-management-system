import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Not, In } from 'typeorm';
import { School } from '../schools/entities/school.entity';
import { Teacher, Staff } from '../employees/entities/employee.entity';
import { Section } from '../academic/entities/academic.entity';
import { SalaryPayment, AuditLog } from '../finance/entities/finance.entity';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(School)
    private schoolRepository: Repository<School>,
    @InjectRepository(Teacher)
    private teacherRepository: Repository<Teacher>,
    @InjectRepository(Staff)
    private staffRepository: Repository<Staff>,
    @InjectRepository(Section)
    private sectionRepository: Repository<Section>,
    @InjectRepository(SalaryPayment)
    private salaryPaymentRepository: Repository<SalaryPayment>,
    @InjectRepository(AuditLog)
    private auditLogRepository: Repository<AuditLog>,
  ) {}

  async getMinistryDashboard() {
    const totalSchools = await this.schoolRepository.count({ where: { isDeleted: false } });
    const totalTeachers = await this.teacherRepository.count({ where: { isDeleted: false } });
    const totalStaff = await this.staffRepository.count({ where: { isDeleted: false } });
    const totalClasses = await this.sectionRepository.count({ where: { isDeleted: false } });

    const recentSchools = await this.schoolRepository.find({
      where: { isDeleted: false },
      order: { createdAt: 'DESC' },
      take: 5,
    });

    return {
      total_schools: totalSchools,
      total_teachers: totalTeachers,
      total_staff: totalStaff,
      total_classes: totalClasses,
      recent_schools: recentSchools.map(s => ({
        id: s.id,
        name: s.name,
        code: s.code,
        school_type: s.schoolType,
      })),
    };
  }

  async getSchoolDashboard(schoolId: number) {
    const totalTeachers = await this.teacherRepository.count({ where: { schoolId, isDeleted: false } });
    const totalStaff = await this.staffRepository.count({ where: { schoolId, isDeleted: false } });
    const totalSections = await this.sectionRepository.count({ where: { schoolId, isDeleted: false } });

    const currentMonth = new Date().toISOString().slice(0, 7);
    const paidTeachers = await this.salaryPaymentRepository.find({
      where: {
        schoolId,
        paymentMonth: currentMonth,
        employeeType: 'teacher',
      },
      select: { employeeId: true },
    });
    const paidTeacherIds = paidTeachers.map(p => p.employeeId);

    const pendingSalariesCount = await this.teacherRepository.count({
      where: {
        schoolId,
        isDeleted: false,
        id: paidTeacherIds.length > 0 ? Not(In(paidTeacherIds)) : undefined,
      },
    });

    return {
      total_teachers: totalTeachers,
      total_staff: totalStaff,
      total_sections: totalSections,
      pending_salary_payments_count: pendingSalariesCount,
      current_month: currentMonth,
    };
  }

  async getAuditLogs(skip = 0, limit = 100) {
    return this.auditLogRepository.find({
      order: { createdAt: 'DESC' },
      skip,
      take: limit,
    });
  }
}
