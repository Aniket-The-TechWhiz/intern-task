import {
  IsString,
  IsNumber,
  IsOptional,
} from 'class-validator';

import {
  ApiProperty,
  ApiPropertyOptional,
} from '@nestjs/swagger';

export class CreateSalaryDto {

  @ApiProperty({
    example: 'Google',
    description: 'Company name',
  })
  @IsString()
  company!: string;

  @ApiProperty({
    example: 'Software Engineer',
  })
  @IsString()
  role!: string;

  @ApiProperty({
    example: 'Bangalore',
  })
  @IsString()
  city!: string;

  @ApiProperty({
    example: 'India',
  })
  @IsString()
  country!: string;

  @ApiProperty({
    example: 'Senior',
  })
  @IsString()
  level!: string;

  @ApiProperty({
    example: 3500000,
  })
  @IsNumber()
  baseSalary!: number;

  @ApiPropertyOptional({
    example: 300000,
    default: 0,
  })
  @IsOptional()
  @IsNumber()
  bonus?: number;

  @ApiPropertyOptional({
    example: 1000000,
    default: 0,
  })
  @IsOptional()
  @IsNumber()
  stock?: number;

  @ApiPropertyOptional({
    example: 5,
  })
  @IsOptional()
  @IsNumber()
  yearsOfExperience?: number;
}