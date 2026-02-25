export const AUTH_ENDPOINTS = {
  LOGIN: '/login',
  REGISTER: '/register',
  REFRESH: '/refresh',
  LOGOUT: '/logout',
}

export const USER_ENDPOINTS = {
  GET_RESULTS: (id: number) => `/users/${id}/results`,
}

export const QUIZ_ENDPOINTS = {
  GET_QUIZZES: '/quizzes',
  GET_QUIZ: (id: number) => `/quizzes/${id}`,
  CREATE_QUIZ: '/quizzes',
  UPDATE_QUIZ: (id: number) => `/quizzes/${id}`,
  DELETE_QUIZ: (id: number) => `/quizzes/${id}`,
  TAKE_QUIZ: (id: number) => `/quizzes/${id}/attempt`,
  RESOLVE_QUIZ: (id: number) => `/quizzes/${id}/resolve`,
  GET_RESULTS: (id: number) => `/quizzes/${id}/results`,
  CHANGE_VISIBILITY: (id: number) => `/quizzes/${id}/visibility`,
}

export const QUIZ_SHARE_ENDPOINTS = {
  SHARE_QUIZ: '/quiz-shares',
  DELETE_SHARE: (id: string) => `/quiz-shares/${id}`,
  GET_SHARE: (code: string) => `/quiz-shares/${code}`,
}

export const QUESTION_ENDPOINTS = {
  TAKE_QUESTION: (id: number) => `/questions/${id}/take`,
}

export const USER_ANSWER_ENDPOINTS = {
  SUBMIT_ANSWER: '/user-answers',
}
