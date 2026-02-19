import { privateApi } from './apiInstances'
import type { UserResultsPagedRes } from './dtos/user/user-results-paged.res'
import type { UserResultsQueryDto } from './dtos/user/user-results-query.dto'
import { USER_ENDPOINTS } from './endpoints'

export const getUserResults = async (userId: number, dto: UserResultsQueryDto) => {
  const response = await privateApi.get<UserResultsPagedRes>(USER_ENDPOINTS.GET_RESULTS(userId), { params: dto })
  return response.data
}
