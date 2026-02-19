import type { QuizShare } from '@/types/quiz-share.interface'

export interface QuizBaseRes {
  id: number
  title: string
  description: string | null
  isPublic: boolean
  maxPoints: number
  questionsCount: number
  ownerId: number
  defaultTimePerQuestion: number
  finishCount: number
  shares?: QuizShare[]
}
