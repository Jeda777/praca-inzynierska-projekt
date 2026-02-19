import { submitAnswer } from '@/services/userAnswerService'
import { useMutation } from '@tanstack/react-query'

export const useSubmitAnswer = () => {
  return useMutation({
    mutationFn: submitAnswer,
  })
}
