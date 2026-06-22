import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { CreateSalaryDto } from './dto/create-salary.dto';
import { FilterSalaryDto } from './dto/filter-salary.dto';

@Injectable()
export class SalaryService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateSalaryDto) {
    const user = await this.prisma.user.findFirst();

    if (!user) {
      throw new NotFoundException(
        'No user found. Please register a user first.',
      );
    }

    // COMPANY
    const normalizedCompany = dto.company.trim().toLowerCase();

    const company = await this.prisma.company.upsert({
      where: { normalizedName: normalizedCompany },
      update: {},
      create: {
        name: dto.company,
        normalizedName: normalizedCompany,
      },
    });

    // ROLE
    const role = await this.prisma.role.upsert({
      where: { name: dto.role },
      update: {},
      create: { name: dto.role },
    });

    // LOCATION
    const location = await this.prisma.location.upsert({
      where: {
        city_country: {
          city: dto.city,
          country: dto.country,
        },
      },
      update: {},
      create: {
        city: dto.city,
        country: dto.country,
      },
    });

    // LEVEL
    const normalizedLevel = dto.level.trim().toLowerCase();

    const level = await this.prisma.level.upsert({
      where: {
        companyLevel: normalizedLevel,
      },
      update: {},
      create: {
        companyLevel: normalizedLevel,
        globalLevel: this.mapLevel(normalizedLevel),
      },
    });

    // VALIDATION
    const base = dto.baseSalary;

    if (base < 50000 || base > 100000000) {
      throw new BadRequestException('Invalid salary value');
    }

    const bonus = dto.bonus ?? 0;
    const stock = dto.stock ?? 0;
    const total = base + bonus + stock;

    // DUPLICATE CHECK
    const duplicate = await this.prisma.salaryReport.findFirst({
      where: {
        userId: user.id,
        companyId: company.id,
        roleId: role.id,
        levelId: level.id,
        yearsOfExperience: dto.yearsOfExperience,
      },
    });

    if (duplicate) {
      throw new BadRequestException(
        'Similar salary report already exists',
      );
    }

    // CREATE REPORT
    return this.prisma.salaryReport.create({
      data: {
        userId: user.id,
        companyId: company.id,
        roleId: role.id,
        locationId: location.id,
        levelId: level.id,
        baseSalary: base,
        bonus,
        stock,
        totalCompensation: total,
        yearsOfExperience: dto.yearsOfExperience,
      },
      include: {
        company: true,
        role: true,
        location: true,
        level: true,
        user: true,
      },
    });
  }

  async search(role?: string, company?: string, country?: string, level?: string) {
    return this.prisma.salaryReport.findMany({
      where: {
        role: role ? { name: role } : undefined,
        company: company ? { name: company } : undefined,
        location: country ? { country } : undefined,
        level: level ? { companyLevel: level.toLowerCase() } : undefined,
      },
      include: {
        company: true,
        role: true,
        location: true,
        level: true,
        user: true,
      },
    });
  }

  async filter(dto: FilterSalaryDto) {
    return this.prisma.salaryReport.findMany({
      where: {
        role: dto.role ? { name: dto.role } : undefined,
        company: dto.company ? { name: dto.company } : undefined,
        location: dto.country ? { country: dto.country } : undefined,
        level: dto.level
          ? { companyLevel: dto.level.toLowerCase() }
          : undefined,

        totalCompensation: {
          gte: dto.minSalary,
          lte: dto.maxSalary,
        },
      },
      include: {
        company: true,
        role: true,
        location: true,
        level: true,
      },
    });
  }

  private mapLevel(level: string): number {
    const map: Record<string, number> = {
      intern: 0,
      fresher: 1,
      junior: 2,
      mid: 3,
      senior: 4,
      staff: 5,
      principal: 6,
    };

    return map[level] ?? 3;
  }
}