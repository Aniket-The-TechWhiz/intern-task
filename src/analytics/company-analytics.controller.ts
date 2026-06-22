import { Controller, Get } from '@nestjs/common';
import { CompanyAnalyticsService } from './company-analytics.service';
import { ExperienceService } from './experience.service';
import { LevelAnalyticsService } from './level-analytics.service';
import { LocationAnalyticsService } from './location-analytics.service';

@Controller('analytics')
export class CompanyAnalyticsController {

  constructor(
    private readonly companyService: CompanyAnalyticsService,
    private readonly experienceService: ExperienceService,
    private readonly levelService: LevelAnalyticsService,
    private readonly locationService: LocationAnalyticsService,
  ) {}

  @Get('companies')
  aggregate() {
    return this.companyService.aggregate();
  }

  @Get('top-companies')
  topCompanies() {
    return this.companyService.topCompanies();
  }

  @Get('experience')
  experience() {
    return this.experienceService.experienceBands();
  }

  @Get('levels')
  levels() {
    return this.levelService.distribution();
  }

  @Get('location')
  location() {
    return this.locationService.averageByCountry();
  }
}