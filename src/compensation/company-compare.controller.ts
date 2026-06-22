import { Controller, Get, Query } from '@nestjs/common';
import { CompanyCompareService } from './company-compare.service';
import { PercentileService } from './percentile.service';

@Controller('compensation')
export class CompanyCompareController {
  constructor(
    private readonly service: CompanyCompareService,
    private readonly percentileService: PercentileService,
  ) {}

  @Get('company-compare')
  compare(
    @Query('role') role: string,
    @Query('level') level?: string,
  ) {
    return this.service.compare(role, level);
  }

  @Get('percentiles')
  getPercentiles(@Query('role') role: string) {
    return this.percentileService.getPercentiles(role);
  }
}