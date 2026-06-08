import {
  IsString,
  IsInt,
  IsEnum,
  IsArray,
  ArrayNotEmpty,
  Min,
  Max
} from 'class-validator';

export enum EducationLevel {
  HIGH_SCHOOL = 'HIGH_SCHOOL',
  BACHELOR = 'BACHELOR',
  MASTER = 'MASTER',
  PHD = 'PHD'
}

export class CreateUserDto {
  @IsString()
  name: string;

  @IsInt()
  age: number;

  @IsString()
  city: string;

  @IsEnum(EducationLevel)
  educationLevel: EducationLevel;

  @IsArray()
  @ArrayNotEmpty()
  goals: string[];

  @IsInt()
  @Min(0)
  @Max(100)
  score_selfGrowth: number;
}
