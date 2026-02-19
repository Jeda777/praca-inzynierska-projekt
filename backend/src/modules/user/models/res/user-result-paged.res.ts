import { PagedRes } from 'src/common/models';
import { UserResultRes } from './user-result.res';
import { ApiProperty } from '@nestjs/swagger';

export class UserResultPagedRes extends PagedRes {
  @ApiProperty({ type: [UserResultRes] })
  data: UserResultRes[];
}
