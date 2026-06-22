import {
  Body,
  Controller,
  Get,
  Post,
  Query,
} from '@nestjs/common';

import {
  ApiTags,
  ApiOperation,
  ApiBody,
  ApiQuery,
} from '@nestjs/swagger';

import { SalaryService } from './salary.service';      // ← THIS IS REQUIRED
import { CreateSalaryDto } from './dto/create-salary.dto';

@ApiTags('Salary')
@Controller('salary')
export class SalaryController {
  constructor(
    private readonly salaryService: SalaryService,
  ) {}

  @Post()
  @ApiOperation({
    summary: 'Submit salary report',
  })
  @ApiBody({
    type: CreateSalaryDto,
  })
  create(@Body() dto: CreateSalaryDto) {
    return this.salaryService.create(dto);
  }

  @Get('search')
  @ApiOperation({
    summary: 'Search salary reports',
  })
  @ApiQuery({ name: 'role', required: false })
  @ApiQuery({ name: 'company', required: false })
  @ApiQuery({ name: 'country', required: false })
  @ApiQuery({ name: 'level', required: false })
  search(
    @Query('role') role?: string,
    @Query('company') company?: string,
    @Query('country') country?: string,
    @Query('level') level?: string,
  ) {
    return this.salaryService.search(
      role,
      company,
      country,
      level,
    );
  }
}