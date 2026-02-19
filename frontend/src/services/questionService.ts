import type { Question } from '@/types/question.interface'
import { privateApi } from './apiInstances'
import { QUESTION_ENDPOINTS } from './endpoints'

export const takeQuestion = async (id: number, code?: string) => {
  const response = await privateApi.get<Question>(QUESTION_ENDPOINTS.TAKE_QUESTION(id), { params: { code } })
  return response.data
}
