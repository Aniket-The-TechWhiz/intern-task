import { Controller, Get, Query } from '@nestjs/common';
import { PercentileService } from './percentile.service';

@Controller('compensation')
export class CompensationController {

  constructor(private percentile: PercentileService) {}

  @Get('percentiles')
  getPercentiles(@Query('role') role: string) {
    return this.percentile.getPercentiles(role);
  }
}