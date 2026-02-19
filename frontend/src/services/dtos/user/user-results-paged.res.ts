import type { PagedRes } from '../paged.res'

export interface UserResultsPagedRes extends PagedRes {
  data: {
    id: number
    quizTitle: string
    points: number
    maxPoints: number
    quizId: number
  }[]
}
