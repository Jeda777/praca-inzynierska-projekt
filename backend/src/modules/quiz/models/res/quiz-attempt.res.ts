import { ApiProperty } from '@nestjs/swagger';

class QuizAttemptResQuestion {
  @ApiProperty()
  id: number;

  @ApiProperty()
  number: number;
}

export class QuizAttemptRes {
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

  @ApiProperty({ type: [QuizAttemptResQuestion] })
  questions: QuizAttemptResQuestion[];
}
