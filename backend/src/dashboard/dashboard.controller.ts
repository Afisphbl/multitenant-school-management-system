import { Controller, Get, UseGuards, Request, Query, ForbiddenException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { DashboardService } from './dashboard.service';
import { UserRole } from '../users/entities/user.entity';

@Controller('api/v1')
@UseGuards(AuthGuard('jwt'))
export class DashboardController {
  constructor(private dashboardService: DashboardService) {}

  @Get('ministry-dashboard')
  async getMinistryDashboard(@Request() req: any) {
    if (req.user.role !== UserRole.MINISTRY_ADMIN) {
      throw new ForbiddenException('Not enough permissions');
    }
    return this.dashboardService.getMinistryDashboard();
  }

  @Get('school-dashboard')
  async getSchoolDashboard(@Request() req: any) {
    if (req.user.role !== UserRole.SCHOOL_DIRECTOR) {
      throw new ForbiddenException('Not enough permissions');
    }
    return this.dashboardService.getSchoolDashboard(req.user.schoolId);
  }

  @Get('audit-logs')
  async getAuditLogs(@Request() req: any, @Query('skip') skip?: string, @Query('limit') limit?: string) {
    if (req.user.role !== UserRole.MINISTRY_ADMIN) {
      throw new ForbiddenException('Not enough permissions');
    }
    return this.dashboardService.getAuditLogs(
      skip ? parseInt(skip, 10) : 0,
      limit ? parseInt(limit, 10) : 100,
    );
  }
}
