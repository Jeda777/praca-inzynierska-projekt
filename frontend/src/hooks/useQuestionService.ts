import { takeQuestion } from '@/services/questionService'
import { useQuery } from '@tanstack/react-query'

export const useTakeQuestion = (id?: number, code?: string) => {
  return useQuery({
    queryKey: ['take-question', id, code],
    queryFn: () => takeQuestion(id!, code),
    enabled: !!id,
  })
}
