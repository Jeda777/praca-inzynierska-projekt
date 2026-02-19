import type { PaginationDto } from '../pagination.dto'
import type { QuizFetchType } from './quiz-fetch-type.type'

export interface QuizQueryDto extends PaginationDto {
  type: QuizFetchType
  search?: string
}
