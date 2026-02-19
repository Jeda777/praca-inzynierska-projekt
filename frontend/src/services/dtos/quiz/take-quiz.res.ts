export interface TakeQuizRes {
  id: number
  title: string
  description?: string
  defaultTimePerQuestion: number
  questions: {
    id: number
    number: number
  }[]
}
