import { ApiProperty } from '@nestjs/swagger';

export class UserResultRes {
  @ApiProperty()
  id: number;

  @ApiProperty()
  points: number;

  @ApiProperty()
  quizTitle: string;

  @ApiProperty()
  quizId: number;

  @ApiProperty()
  maxPoints: number;
}
