import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DashboardService } from './dashboard.service';
import { DashboardController } from './dashboard.controller';
import { School } from '../schools/entities/school.entity';
import { Teacher, Staff } from '../employees/entities/employee.entity';
import { Section } from '../academic/entities/academic.entity';
import { SalaryPayment, AuditLog } from '../finance/entities/finance.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([School, Teacher, Staff, Section, SalaryPayment, AuditLog]),
  ],
  providers: [DashboardService],
  controllers: [DashboardController],
})
export class DashboardModule {}
