import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
@Injectable()
export class ExperienceService {

 constructor(
  private prisma: PrismaService
 ){}

 async experienceBands(){

  const reports=
  await this.prisma.salaryReport.findMany();

  return reports.map(r=>({

    years:r.yearsOfExperience,

    totalComp:r.totalCompensation

  }));
 }
}