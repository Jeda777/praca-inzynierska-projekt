import { ApiProperty } from '@nestjs/swagger';

class QuizBaseResShare {
  @ApiProperty()
  id: string;

  @ApiProperty()
  quizId: number;

  @ApiProperty({ nullable: true, type: 'string', format: 'date-time' })
  expiresAt: Date | null;
}

export class QuizBaseRes {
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
  questionsCount: number;

  @ApiProperty()
  ownerId: number;

  @ApiProperty()
  defaultTimePerQuestion: number;

  @ApiProperty()
  finishCount: number;

  @ApiProperty({ type: [QuizBaseResShare] })
  shares: QuizBaseResShare[];
}
