import { privateApi } from './apiInstances'
import type { CreateQuizDto } from './dtos/quiz/create-quiz.dto'
import type { QuizPagedRes } from './dtos/quiz/quiz-paged.res'
import type { QuizQueryDto } from './dtos/quiz/quiz-query.dto'
import type { TakeQuizRes } from './dtos/quiz/take-quiz.res'
import { QUIZ_ENDPOINTS } from './endpoints'

export const createQuiz = async (quizData: CreateQuizDto) => {
  const response = await privateApi.post(QUIZ_ENDPOINTS.CREATE_QUIZ, quizData)
  return response.data
}

export const getQuizzes = async (query: QuizQueryDto) => {
  const response = await privateApi.get<QuizPagedRes>(QUIZ_ENDPOINTS.GET_QUIZZES, { params: query })
  return response.data
}

export const getQuiz = async (id: number, query: { includeCorrectAnswers?: boolean } = {}) => {
  const response = await privateApi.get(QUIZ_ENDPOINTS.GET_QUIZ(id), { params: query })
  return response.data
}

export const deleteQuiz = async (id: number) => {
  const response = await privateApi.delete(QUIZ_ENDPOINTS.DELETE_QUIZ(id))
  return response.data
}

export const updateQuiz = async (data: { id: number; quizData: CreateQuizDto }) => {
  const response = await privateApi.put(QUIZ_ENDPOINTS.UPDATE_QUIZ(data.id), data.quizData)
  return response.data
}

export const takeQuiz = async (id: number, code?: string) => {
  const response = await privateApi.get<TakeQuizRes>(QUIZ_ENDPOINTS.TAKE_QUIZ(id), { params: { code } })
  return response.data
}

export const resolveQuiz = async (data: {
  id: number
  code?: string
  data?: { answers?: { questionId: number; answerIds: number[] }[] }
}) => {
  const response = await privateApi.post(QUIZ_ENDPOINTS.RESOLVE_QUIZ(data.id), data.data, { params: { code: data.code } })
  return response.data
}

export const getQuizResults = async (id: number) => {
  const response = await privateApi.get<{
    id: number
    title: string
    maxPoints: number
    results: { user: { username: string }; points: number; id: number }[]
  }>(QUIZ_ENDPOINTS.GET_RESULTS(id))
  return response.data
}

export const changeQuizVisibility = async (id: number) => {
  const response = await privateApi.patch(QUIZ_ENDPOINTS.CHANGE_VISIBILITY(id))
  return response.data
}
