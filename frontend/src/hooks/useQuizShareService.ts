import { deleteQuizShare, getQuizShare, shareQuiz } from '@/services/quizShareService'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

export const useShareQuiz = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: shareQuiz,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizzes'] })
    },
  })
}

export const useDeleteQuizShare = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: deleteQuizShare,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizzes'] })
    },
  })
}

export const useGetQuizShare = (code?: string) => {
  return useQuery({
    queryKey: ['quizShare', code],
    queryFn: () => getQuizShare(code!),
    enabled: !!code,
  })
}
