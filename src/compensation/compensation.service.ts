import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CompensationService {
  constructor(private prisma: PrismaService) {}

  async compare(role: string, level?: string) {

    const reports = await this.prisma.salaryReport.findMany({
      where: {
        role: {
          name: role,
        },
        level: level
          ? {
              companyLevel: level,
            }
          : undefined,
      },
      include: {
        company: true,
        location: true,
        level: true,
      },
    });

    const salaries = reports.map(r => r.totalCompensation);

    const avg = this.average(salaries);
    const median = this.median(salaries);

    return {
      count: reports.length,
      average: avg,
      median: median,
      data: reports,
    };
  }

  private average(arr: number[]) {
    return arr.reduce((a, b) => a + b, 0) / (arr.length || 1);
  }

  private median(arr: number[]) {
    const sorted = [...arr].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);

    if (sorted.length === 0) return 0;
    if (sorted.length % 2 === 0) {
      return (sorted[mid - 1] + sorted[mid]) / 2;
    }

    return sorted[mid];
  }
}