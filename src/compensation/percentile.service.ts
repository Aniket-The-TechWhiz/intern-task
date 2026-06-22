import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class PercentileService {
  constructor(private prisma: PrismaService) {}

  async getPercentiles(role: string) {
    const reports = await this.prisma.salaryReport.findMany({
      where: {
        role: {
          name: role,
        },
      },
    });

    const salaries = reports
      .map(r => r.totalCompensation)
      .sort((a, b) => a - b);

    return {
      count: salaries.length,
      p25: this.percentile(salaries, 25),
      p50: this.percentile(salaries, 50),
      p75: this.percentile(salaries, 75),
    };
  }

  private percentile(arr: number[], p: number) {
    if (arr.length === 0) return 0;

    const index = (p / 100) * (arr.length - 1);
    const lower = Math.floor(index);
    const upper = Math.ceil(index);

    if (lower === upper) return arr[lower];

    return arr[lower] + (arr[upper] - arr[lower]) * (index - lower);
  }
}