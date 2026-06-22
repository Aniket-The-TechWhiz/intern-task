import { Controller, Get, Query } from '@nestjs/common';
import { SalaryInsightService } from './salary-insight.service';

@Controller('insights')
export class SalaryInsightController {

  constructor(private service: SalaryInsightService) {}

  @Get('salary')
  analyze(
    @Query('role') role: string,
    @Query('company') company: string,
    @Query('salary') salary: number
  ) {
    return this.service.analyze(role, company, Number(salary));
  }
}