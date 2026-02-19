import { privateApi } from './apiInstances'
import { USER_ANSWER_ENDPOINTS } from './endpoints'

export const submitAnswer = async (data: { questionId: number; answerIds: number[] }) => {
  const response = await privateApi.post(USER_ANSWER_ENDPOINTS.SUBMIT_ANSWER, data)
  return response.data
}
