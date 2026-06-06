import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Teacher, Staff } from './entities/employee.entity';
import { EmployeesService } from './employees.service';
import { EmployeesController } from './employees.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Teacher, Staff])],
  providers: [EmployeesService],
  controllers: [EmployeesController],
})
export class EmployeesModule {}
