import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';

import { CompanyAnalyticsController } from './company-analytics.controller';

import { CompanyAnalyticsService } from './company-analytics.service';
import { ExperienceService } from './experience.service';
import { LevelAnalyticsService } from './level-analytics.service';
import { LocationAnalyticsService } from './location-analytics.service';

@Module({
  imports: [PrismaModule],

  controllers: [
    CompanyAnalyticsController,
  ],

  providers: [
    CompanyAnalyticsService,
    ExperienceService,
    LevelAnalyticsService,
    LocationAnalyticsService,
  ],
})
export class AnalyticsModule {}