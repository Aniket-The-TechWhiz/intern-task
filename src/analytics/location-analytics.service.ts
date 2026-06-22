import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class LocationAnalyticsService {
  constructor(private prisma: PrismaService) {}

  async averageByCountry() {
    const reports = await this.prisma.salaryReport.findMany({
      include: {
        location: true,
      },
    });

    const grouped: Record<string, number[]> = {};

    for (const report of reports) {
      const country = report.location.country;

      if (!grouped[country]) {
        grouped[country] = [];
      }

      grouped[country].push(report.totalCompensation);
    }

    return Object.entries(grouped).map(([country, salaries]) => ({
      country,
      average:
        salaries.reduce((a, b) => a + b, 0) / salaries.length,
    }));
  }
}