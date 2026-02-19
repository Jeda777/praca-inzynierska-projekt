import { ApiProperty } from '@nestjs/swagger';

export class QuizShareRes {
  @ApiProperty()
  id: string;

  @ApiProperty()
  quizId: number;

  @ApiProperty({ nullable: true, type: 'string', format: 'date-time' })
  expiresAt: Date | null;
}
