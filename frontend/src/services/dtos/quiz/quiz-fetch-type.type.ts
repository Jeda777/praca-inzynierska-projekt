export const QuizFetchType = {
  Popular: 'popular',
  My: 'my',
} as const

export type QuizFetchType = (typeof QuizFetchType)[keyof typeof QuizFetchType]
