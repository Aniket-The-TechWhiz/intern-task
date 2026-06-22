import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LevelAnalyticsService {
  constructor(private prisma: PrismaService) {}

  async distribution() {
    const reports = await this.prisma.salaryReport.findMany({
      include: {
        level: true,
      },
    });

    const map: Record<string, number> = {};

    for (const report of reports) {
      const level = report.level.companyLevel;

      map[level] = (map[level] || 0) + 1;
    }

    return map;
  }
}