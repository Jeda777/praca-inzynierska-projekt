import { PagedRes } from 'src/common/models';
import { QuizBaseRes } from './quiz-base.res';
import { ApiProperty } from '@nestjs/swagger';

export class QuizPagedRes extends PagedRes {
  @ApiProperty({ type: [QuizBaseRes] })
  data: QuizBaseRes[];
}
