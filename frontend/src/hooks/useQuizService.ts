import type { QuizQueryDto } from '@/services/dtos/quiz/quiz-query.dto'
import {
  changeQuizVisibility,
  createQuiz,
  deleteQuiz,
  getQuiz,
  getQuizResults,
  getQuizzes,
  resolveQuiz,
  takeQuiz,
  updateQuiz,
} from '@/services/quizService'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'

export const useCreateQuiz = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createQuiz,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizzes'] })
    },
  })
}

export const useGetQuizzes = (query: QuizQueryDto) => {
  return useQuery({
    queryKey: ['quizzes', query],
    queryFn: () => getQuizzes(query),
  })
}

export const useGetQuiz = (id?: number, query?: { includeCorrectAnswers?: boolean }) => {
  return useQuery({
    queryKey: ['quiz', id, query],
    queryFn: () => getQuiz(id!, query),
    enabled: !!id,
    retry: (failureCount, error: any) => {
      if (error?.response?.status === 403 || error?.response?.status === 404) {
        return false
      }

      return failureCount < 3
    },
  })
}

export const useDeleteQuiz = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteQuiz,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizzes'] })
      toast.success('Quiz został usunięty')
    },
    onError: () => {
      toast.error('Nie udało się usunąć quizu')
    },
  })
}

export const useUpdateQuiz = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateQuiz,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizzes'] })
    },
  })
}

export const useTakeQuiz = (id?: number, code?: string) => {
  return useQuery({
    queryKey: ['take-quiz', id, code],
    queryFn: () => takeQuiz(id!, code),
    enabled: !!id,
  })
}

export const useResolveQuiz = () => {
  return useMutation({
    mutationFn: resolveQuiz,
  })
}

export const useGetQuizResults = (id?: number, enabled?: boolean) => {
  return useQuery({
    queryKey: ['quiz-results', id],
    queryFn: () => getQuizResults(id!),
    enabled: !!id && enabled !== false,
  })
}

export const useChangeQuizVisibility = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: changeQuizVisibility,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizzes'] })
      toast.success('Widoczność quizu została zmieniona')
    },
    onError: () => {
      toast.error('Nie udało się zmienić widoczności quizu')
    },
  })
}
