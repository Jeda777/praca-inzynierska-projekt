import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { QuestionType } from 'src/common/database/enums';

class QuizResAnswer {
  @ApiProperty()
  id: number;

  @ApiProperty()
  content: string;

  @ApiProperty()
  number: number;

  @ApiProperty()
  questionId: number;

  @ApiPropertyOptional()
  isCorrect: boolean;
}

class QuizResQuestion {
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

  @ApiProperty({ type: [QuizResAnswer] })
  answers: QuizResAnswer[];
}

export class QuizRes {
  @ApiProperty()
  id: number;

  @ApiProperty()
  title: string;

  @ApiProperty({ nullable: true, type: 'string' })
  description: string | null;

  @ApiProperty()
  isPublic: boolean;

  @ApiProperty()
  maxPoints: number;

  @ApiProperty()
  ownerId: number;

  @ApiProperty()
  defaultTimePerQuestion: number;

  @ApiProperty()
  finishCount: number;

  @ApiProperty({ type: [QuizResQuestion] })
  questions: QuizResQuestion[];
}
