import type { PaginationDto } from '../pagination.dto'

export interface UserResultsQueryDto extends PaginationDto {
  search?: string
}
