import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { FinanceService } from './finance.service';

@Controller('api/v1/finance')
@UseGuards(AuthGuard('jwt'))
export class FinanceController {
  constructor(private financeService: FinanceService) {}

  @Get('salaries')
  async getSalaries(@Request() req: any) {
    return this.financeService.findAllPayments(req.user.schoolId);
  }

  @Post('salaries')
  async createSalary(@Body() paymentData: any, @Request() req: any) {
    return this.financeService.createPayment(paymentData, req.user.schoolId);
  }
}
