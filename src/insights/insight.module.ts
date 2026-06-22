import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';

import { SalaryInsightController } from './salary-insight.controller';
import { SalaryInsightService } from './salary-insight.service';

@Module({
  imports: [PrismaModule],
  controllers: [SalaryInsightController],
  providers: [SalaryInsightService],
})
export class InsightModule {}