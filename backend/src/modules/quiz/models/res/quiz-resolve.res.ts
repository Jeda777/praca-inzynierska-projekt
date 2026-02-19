import { ApiProperty } from '@nestjs/swagger';
import { QuizRes } from './quiz.res';

export class QuizResolveRes extends QuizRes {
  @ApiProperty()
  score: number;
}
