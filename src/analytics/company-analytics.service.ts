import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class CompanyAnalyticsService {

  constructor(private prisma: PrismaService){}

  async aggregate() {

    const reports = await this.prisma.salaryReport.findMany({
      include:{
        company:true
      }
    });

    const grouped: Record<string, number[]> = {};

    for(const r of reports){

      const company=r.company.name;

      if(!grouped[company]){
        grouped[company]=[];
      }

      grouped[company].push(r.totalCompensation);

    }

    return Object.entries(grouped).map(([company,salaries])=>({

      company,

      reports:salaries.length,

      average:
      salaries.reduce((a,b)=>a+b,0)/salaries.length,

      max:Math.max(...salaries),

      min:Math.min(...salaries)

    }));
  }
  async topCompanies() {

  const data=await this.aggregate();

  return data.sort(
    (a,b)=>b.average-a.average
  );
}
}