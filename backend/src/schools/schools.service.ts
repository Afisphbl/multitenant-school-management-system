import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { School } from './entities/school.entity';
import { AuditLog } from '../finance/entities/finance.entity';
import { User, UserRole } from '../users/entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class SchoolsService {
  constructor(
    @InjectRepository(School)
    private schoolsRepository: Repository<School>,
    @InjectRepository(AuditLog)
    private auditLogRepository: Repository<AuditLog>,
    @InjectRepository(User)
    private usersRepository: Repository<User>,
  ) {}

  async findAll(): Promise<School[]> {
    return this.schoolsRepository.find({ where: { isDeleted: false } });
  }

  async create(schoolData: any, userId: number): Promise<School> {
    const existing = await this.schoolsRepository.findOne({ where: { code: schoolData.code } });
    if (existing) {
      throw new ConflictException('The school with this code already exists in the system.');
    }
    const school = this.schoolsRepository.create(schoolData);
    const savedSchool = await this.schoolsRepository.save(school) as any;

    const auditLog = this.auditLogRepository.create({
      userId,
      action: 'CREATE_SCHOOL',
      resource: 'school',
      resourceId: savedSchool.id,
      details: `Created school ${savedSchool.name} (${savedSchool.code})`,
    });
    await this.auditLogRepository.save(auditLog);

    return savedSchool;
  }

  async findOne(id: number): Promise<School> {
    const school = await this.schoolsRepository.findOne({ where: { id, isDeleted: false } });
    if (!school) {
      throw new NotFoundException('School not found');
    }
    return school;
  }

  async createDirector(schoolId: number, directorData: any): Promise<User> {
    await this.findOne(schoolId);

    const existingUser = await this.usersRepository.findOne({ where: { email: directorData.email } });
    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(directorData.password, 10);
    const user = this.usersRepository.create({
      ...directorData,
      hashedPassword,
      role: UserRole.SCHOOL_DIRECTOR,
      schoolId,
    });

    return this.usersRepository.save(user) as any;
  }
}
