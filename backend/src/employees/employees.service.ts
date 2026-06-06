import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Teacher, Staff } from './entities/employee.entity';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Teacher)
    private teacherRepository: Repository<Teacher>,
    @InjectRepository(Staff)
    private staffRepository: Repository<Staff>,
  ) {}

  async findAllTeachers(schoolId?: number): Promise<Teacher[]> {
    const where: any = { isDeleted: false };
    if (schoolId) where.schoolId = schoolId;
    return this.teacherRepository.find({ where });
  }

  async createTeacher(teacherData: any, schoolId: number): Promise<Teacher> {
    const teacher = this.teacherRepository.create({ ...teacherData, schoolId });
    return this.teacherRepository.save(teacher) as any;
  }

  async findAllStaff(schoolId?: number): Promise<Staff[]> {
    const where: any = { isDeleted: false };
    if (schoolId) where.schoolId = schoolId;
    return this.staffRepository.find({ where });
  }

  async createStaff(staffData: any, schoolId: number): Promise<Staff> {
    const staff = this.staffRepository.create({ ...staffData, schoolId });
    return this.staffRepository.save(staff) as any;
  }
}
