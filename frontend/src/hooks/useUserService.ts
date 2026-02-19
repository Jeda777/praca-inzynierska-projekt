import type { UserResultsQueryDto } from '@/services/dtos/user/user-results-query.dto'
import { getUserResults } from '@/services/userService'
import { useQuery } from '@tanstack/react-query'

export const useGetUserResults = (dto: UserResultsQueryDto, userId?: number) => {
  return useQuery({
    queryKey: ['userResults', userId, dto],
    queryFn: () => getUserResults(userId!, dto),
    enabled: !!userId,
  })
}
