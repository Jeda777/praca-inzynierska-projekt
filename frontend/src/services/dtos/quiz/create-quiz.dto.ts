import type { QuestionType } from '@/types/question-type.type'

export interface CreateQuizDto {
  title: string
  description?: string
  isPublic: boolean
  defaultTimePerQuestion: number
  questions: {
    content: string
    number: number
    points: number
    time?: number | null
    type: QuestionType
    answers: {
      content: string
      isCorrect: boolean
      number: number
    }[]
  }[]
}
