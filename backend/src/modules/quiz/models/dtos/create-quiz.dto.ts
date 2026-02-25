import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMinSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  Min,
  minLength,
  MinLength,
  ValidateNested,
} from 'class-validator';
import { QuestionType } from 'src/common/database/enums';

class CreateAnswerDto {
  @ApiProperty({ minLength: 1 })
  @IsString()
  @MinLength(1)
  content: string;

  @ApiProperty()
  @IsInt()
  @IsPositive()
  number: number;

  @ApiProperty()
  @IsBoolean()
  isCorrect: boolean;
}

class CreateQuestionDto {
  @ApiProperty({ minLength: 3 })
  @IsString()
  @MinLength(3)
  content: string;

  @ApiProperty()
  @IsInt()
  @IsPositive()
  number: number;

  @ApiProperty()
  @IsInt()
  @IsPositive()
  points: number;

  @ApiPropertyOptional()
  @IsInt()
  @IsPositive()
  @IsOptional()
  time?: number;

  @ApiProperty({ enum: QuestionType })
  @IsEnum(QuestionType)
  type: QuestionType;

  @ApiProperty({ type: [CreateAnswerDto], minItems: 2 })
  @IsArray()
  @ValidateNested({ each: true })
  @ArrayMinSize(2)
  @Type(() => CreateAnswerDto)
  answers: CreateAnswerDto[];
}

export class CreateQuizDto {
  @ApiProperty({ minLength: 3 })
  @IsString()
  @MinLength(3)
  title: string;

  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  description?: string;

  @ApiProperty()
  @IsBoolean()
  isPublic: boolean;

  @ApiProperty()
  @IsInt()
  @IsPositive()
  defaultTimePerQuestion: number;

  @ApiProperty({ type: [CreateQuestionDto], minItems: 1 })
  @IsArray()
  @ValidateNested({ each: true })
  @ArrayMinSize(1)
  @Type(() => CreateQuestionDto)
  questions: CreateQuestionDto[];
}
