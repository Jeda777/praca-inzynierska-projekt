import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsInt, IsPositive } from 'class-validator';

export class CreateUserAnswerDto {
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
