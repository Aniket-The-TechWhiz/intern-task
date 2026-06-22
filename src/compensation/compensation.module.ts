import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';

import { CompanyCompareController } from './company-compare.controller';
import { CompanyCompareService } from './company-compare.service';
import { PercentileService } from './percentile.service';

@Module({
  imports: [PrismaModule],
  controllers: [CompanyCompareController],
  providers: [
    CompanyCompareService,
    PercentileService,
  ],
})
export class CompensationModule {}