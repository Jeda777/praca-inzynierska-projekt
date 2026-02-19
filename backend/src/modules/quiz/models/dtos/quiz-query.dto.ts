import { PaginationDto } from 'src/common/models';
import { QuizFetchType } from '../enums/quiz-fetch-type.enum';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class QuizQueryDto extends PaginationDto {
  @ApiProperty({ enum: QuizFetchType })
  @IsEnum(QuizFetchType)
  type: QuizFetchType;

  @ApiPropertyOptional()
  @IsString()
  @IsNotEmpty()
  @IsOptional()
  search?: string;
}
