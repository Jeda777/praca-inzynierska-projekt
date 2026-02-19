import { ApiProperty } from '@nestjs/swagger';
import { QuestionType } from 'src/common/database/enums';

class QuestionTakeAnswerRes {
  @ApiProperty()
  id: number;

  @ApiProperty()
  content: string;

  @ApiProperty()
  number: number;
}

export class QuestionTakeRes {
  @ApiProperty()
  id: number;

  @ApiProperty()
  number: number;

  @ApiProperty()
  content: string;

  @ApiProperty({ type: 'number', nullable: true })
  time: number | null;

  @ApiProperty()
  points: number;

  @ApiProperty()
  quizId: number;

  @ApiProperty({ enum: QuestionType })
  type: QuestionType;

  @ApiProperty({ type: [QuestionTakeAnswerRes] })
  answers: QuestionTakeAnswerRes[];
}
