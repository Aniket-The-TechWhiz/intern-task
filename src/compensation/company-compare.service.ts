import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CompanyCompareService {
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
      },
    });

    // group by company
    const grouped: Record<string, number[]> = {};

    for (const r of reports) {
      const name = r.company.name;

      if (!grouped[name]) {
        grouped[name] = [];
      }

      grouped[name].push(r.totalCompensation);
    }

    // build response
    const result = Object.entries(grouped).map(([company, salaries]) => {
      return {
        company,
        count: salaries.length,
        median: this.median(salaries),
        average: this.average(salaries),
      };
    });

    // sort by median (IMPORTANT for intelligence feel)
    result.sort((a, b) => b.median - a.median);

    return {
      role,
      level: level || "all",
      companies: result,
    };
  }

  private median(arr: number[]) {
    const sorted = [...arr].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);

    if (sorted.length === 0) return 0;

    return sorted.length % 2 === 0
      ? (sorted[mid - 1] + sorted[mid]) / 2
      : sorted[mid];
  }

  private average(arr: number[]) {
    if (!arr.length) return 0;
    return arr.reduce((a, b) => a + b, 0) / arr.length;
  }
}