import { Controller, Get, Post, Body, UseGuards, Request, ForbiddenException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AcademicService } from './academic.service';
import { UserRole } from '../users/entities/user.entity';

@Controller('api/v1')
@UseGuards(AuthGuard('jwt'))
export class AcademicController {
  constructor(private academicService: AcademicService) {}

  @Get('grades')
  async getGrades(@Request() req: any) {
    if (!req.user.schoolId && req.user.role !== UserRole.MINISTRY_ADMIN) {
        throw new ForbiddenException('School ID required');
    }
    const schoolId = req.user.schoolId;
    return this.academicService.findAllGrades(schoolId);
  }

  @Post('grades')
  async createGrade(@Body() gradeData: any, @Request() req: any) {
    return this.academicService.createGrade(gradeData, req.user.schoolId);
  }

  @Get('sections')
  async getSections(@Request() req: any) {
    return this.academicService.findAllSections(req.user.schoolId);
  }

  @Post('sections')
  async createSection(@Body() sectionData: any, @Request() req: any) {
    return this.academicService.createSection(sectionData, req.user.schoolId);
  }

  @Get('subjects')
  async getSubjects(@Request() req: any) {
    return this.academicService.findAllSubjects(req.user.schoolId);
  }

  @Post('subjects')
  async createSubject(@Body() subjectData: any, @Request() req: any) {
    return this.academicService.createSubject(subjectData, req.user.schoolId);
  }
}
