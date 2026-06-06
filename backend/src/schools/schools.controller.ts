import { Controller, Get, Post, Body, Param, UseGuards, Request, ForbiddenException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { SchoolsService } from './schools.service';
import { UserRole } from '../users/entities/user.entity';

@Controller('api/v1/schools')
@UseGuards(AuthGuard('jwt'))
export class SchoolsController {
  constructor(private schoolsService: SchoolsService) {}

  @Get()
  async findAll(@Request() req: any) {
    if (req.user.role !== UserRole.MINISTRY_ADMIN) {
      throw new ForbiddenException('Not enough permissions');
    }
    return this.schoolsService.findAll();
  }

  @Post()
  async create(@Body() schoolData: any, @Request() req: any) {
    if (req.user.role !== UserRole.MINISTRY_ADMIN) {
      throw new ForbiddenException('Not enough permissions');
    }
    return this.schoolsService.create(schoolData, req.user.id);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req: any) {
    const schoolId = parseInt(id, 10);
    if (req.user.role !== UserRole.MINISTRY_ADMIN && req.user.schoolId !== schoolId) {
      throw new ForbiddenException('Not enough permissions');
    }
    return this.schoolsService.findOne(schoolId);
  }

  @Post(':id/director')
  async createDirector(@Param('id') id: string, @Body() directorData: any, @Request() req: any) {
    if (req.user.role !== UserRole.MINISTRY_ADMIN) {
      throw new ForbiddenException('Not enough permissions');
    }
    return this.schoolsService.createDirector(parseInt(id, 10), directorData);
  }
}
