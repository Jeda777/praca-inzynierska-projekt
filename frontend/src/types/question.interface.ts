import type { Answer } from './answer.interface'
import type { QuestionType } from './question-type.type'

export interface Question {
  id: number
  quizId: number
  number: number
  content: string
  time?: number
  points: number
  type: QuestionType
  answers?: Answer[]
}
