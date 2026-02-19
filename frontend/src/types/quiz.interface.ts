import type { Question } from './question.interface'
import type { QuizShare } from './quiz-share.interface'
import type { User } from './user.interface'

export interface Quiz {
  id: number
  ownerId: number
  owner?: User
  title: string
  description?: string
  isPublic: boolean
  defaultTimePerQuestion?: number
  questions?: Question[]
  shares?: QuizShare[]
  finishCount?: number
  questionsCount?: number
  maxPoints: number
}
