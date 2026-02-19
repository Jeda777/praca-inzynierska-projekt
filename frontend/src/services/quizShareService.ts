import type { QuizShare } from '@/types/quiz-share.interface'
import { privateApi } from './apiInstances'
import type { CreateQuizShareDto } from './dtos/quiz-share/create-quiz-share.dto'
import { QUIZ_SHARE_ENDPOINTS } from './endpoints'

export const shareQuiz = async (dto: CreateQuizShareDto) => {
  const response = await privateApi.post(QUIZ_SHARE_ENDPOINTS.SHARE_QUIZ, dto)
  return response.data
}

export const deleteQuizShare = async (id: string) => {
  const response = await privateApi.delete(QUIZ_SHARE_ENDPOINTS.DELETE_SHARE(id))
  return response.data
}

export const getQuizShare = async (code: string) => {
  const response = await privateApi.get<QuizShare>(QUIZ_SHARE_ENDPOINTS.GET_SHARE(code))
  return response.data
}
