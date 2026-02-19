import { ApiProperty } from '@nestjs/swagger';

class QuizResultResUserResult {
  @ApiProperty()
  id: number;

  @ApiProperty({ type: 'number', nullable: true })
  points: number | null;

  @ApiProperty({
    type: 'object',
    properties: {
      username: { type: 'string' },
    },
  })
  user: {
    username: string;
  };
}

export class QuizResultRes {
  @ApiProperty()
  id: number;

  @ApiProperty()
  title: string;

  @ApiProperty()
  maxPoints: number;

  @ApiProperty({ type: [QuizResultResUserResult] })
  results: QuizResultResUserResult[];
}
