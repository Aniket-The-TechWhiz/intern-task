import { Module } from '@nestjs/common';

import { AuthModule } from './auth/auth.module';
import { SalaryModule } from './salary/salary.module';
import { CompensationModule } from './compensation/compensation.module';
import { InsightModule } from './insights/insight.module';
import { PrismaModule } from './prisma/prisma.module';
import { AnalyticsModule } from './analytics/analytics.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    SalaryModule,
    CompensationModule,
    InsightModule,
    AnalyticsModule, 
  ],
})
export class AppModule {}