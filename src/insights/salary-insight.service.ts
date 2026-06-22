import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class SalaryInsightService {
  constructor(private prisma: PrismaService) {}

  async analyze(role: string, company: string, totalComp: number) {

    const reports = await this.prisma.salaryReport.findMany({
      where: {
        role: { name: role },
      },
    });

    const salaries = reports.map(r => r.totalCompensation);

    if (!salaries.length) {
      return {
        message: "Not enough data for insights",
      };
    }

    const median = this.median(salaries);
    const percentileRank = this.percentileRank(salaries, totalComp);

    return {
      role,
      company,
      inputSalary: totalComp,
      marketMedian: median,
      percentile: percentileRank,
      verdict: this.getVerdict(totalComp, median),
      insight: this.getInsight(totalComp, median, percentileRank),
    };
  }

  private median(arr: number[]) {
    const sorted = [...arr].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);

    if (!sorted.length) return 0;

    return sorted.length % 2 === 0
      ? (sorted[mid - 1] + sorted[mid]) / 2
      : sorted[mid];
  }

  private percentileRank(arr: number[], value: number) {
    const below = arr.filter(v => v < value).length;
    return Math.round((below / arr.length) * 100);
  }

  private getVerdict(value: number, median: number) {
    if (value < median * 0.8) return "Below Market";
    if (value > median * 1.2) return "Above Market";
    return "Fair Market";
  }

  private getInsight(value: number, median: number, percentile: number) {
    if (value < median * 0.8) {
      return `This offer is significantly below market standards.`;
    }

    if (value > median * 1.2) {
      return `This offer is strong and above typical compensation levels.`;
    }

    return `This offer is aligned with current market compensation trends.`;
  }

  async detectOutliers(role:string){

  const reports=
  await this.prisma.salaryReport.findMany({
    where:{
    role:{name:role}
    }
  });

  const avg=
  reports.reduce(
  (a,b)=>a+b.totalCompensation,0
  )/reports.length;

  return reports.filter(
  r=>r.totalCompensation>avg*2
  );
  }
}