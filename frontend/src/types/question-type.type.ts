export const QuestionType = {
  MultipleChoice: 'multiple_choice',
  TrueFalse: 'true_false',
  SingleChoice: 'single_choice',
} as const
export type QuestionType = (typeof QuestionType)[keyof typeof QuestionType]
