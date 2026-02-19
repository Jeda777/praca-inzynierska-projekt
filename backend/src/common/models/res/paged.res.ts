import { ApiProperty } from '@nestjs/swagger';
import { PageMetaRes } from './page-meta.res';

export class PagedRes {
  @ApiProperty({ type: PageMetaRes })
  meta: PageMetaRes;
}
