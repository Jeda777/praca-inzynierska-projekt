import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsArray, IsInt, IsPositive, ValidateNested } from 'class-validator';

class CreateUserAnswerDto {
  @ApiProperty()
  @IsInt()
  @IsPositive()
  questionId: number;
  @ApiProperty()
  @IsArray()
  @IsInt({ each: true })
  @IsPositive({ each: true })
  answerIds: number[];
}

export class ResolveQuizDto {
  @ApiPropertyOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateUserAnswerDto)
  answers?: CreateUserAnswerDto[];
}
