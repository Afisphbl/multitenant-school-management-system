import { Controller, Get, Post, Body, UseGuards, Request, Query } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { EmployeesService } from './employees.service';
import { UserRole } from '../users/entities/user.entity';

@Controller('api/v1')
@UseGuards(AuthGuard('jwt'))
export class EmployeesController {
  constructor(private employeesService: EmployeesService) {}

  @Get('teachers')
  async getTeachers(@Request() req: any, @Query('school_id') schoolId?: string) {
    let targetSchoolId = schoolId ? parseInt(schoolId, 10) : undefined;

    if (req.user.role !== UserRole.MINISTRY_ADMIN) {
      targetSchoolId = req.user.schoolId;
    }

    return this.employeesService.findAllTeachers(targetSchoolId);
  }

  @Post('teachers')
  async createTeacher(@Body() teacherData: any, @Request() req: any) {
    let schoolId = teacherData.school_id;
    if (req.user.role !== UserRole.MINISTRY_ADMIN) {
      schoolId = req.user.schoolId;
    }
    return this.employeesService.createTeacher(teacherData, schoolId);
  }

  @Get('staff')
  async getStaff(@Request() req: any, @Query('school_id') schoolId?: string) {
    let targetSchoolId = schoolId ? parseInt(schoolId, 10) : undefined;

    if (req.user.role !== UserRole.MINISTRY_ADMIN) {
      targetSchoolId = req.user.schoolId;
    }

    return this.employeesService.findAllStaff(targetSchoolId);
  }

  @Post('staff')
  async createStaff(@Body() staffData: any, @Request() req: any) {
    let schoolId = staffData.school_id;
    if (req.user.role !== UserRole.MINISTRY_ADMIN) {
      schoolId = req.user.schoolId;
    }
    return this.employeesService.createStaff(staffData, schoolId);
  }
}
