import type { PagedRes } from '../paged.res'
import type { QuizBaseRes } from './quiz-base.res'

export interface QuizPagedRes extends PagedRes {
  data: QuizBaseRes[]
}
