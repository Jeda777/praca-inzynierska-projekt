import { ApiProperty } from '@nestjs/swagger';

export class AuthRes {
  @ApiProperty()
  id: number;

  @ApiProperty()
  email: string;

  @ApiProperty()
  username: string;

  @ApiProperty()
  accessToken: string;
}
