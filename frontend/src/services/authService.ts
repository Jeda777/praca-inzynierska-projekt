import { privateApi, publicApi } from './apiInstances'
import type { LoginDto } from './dtos/auth/login.dto'
import type { RegisterDto } from './dtos/auth/register.dto'
import { AUTH_ENDPOINTS } from './endpoints'

export const login = async (dto: LoginDto) => {
  const response = await publicApi.post(AUTH_ENDPOINTS.LOGIN, dto)
  return response.data
}

export const register = async (dto: RegisterDto) => {
  const response = await publicApi.post(AUTH_ENDPOINTS.REGISTER, dto)
  return response.data
}

export const logout = async () => {
  await privateApi.post(AUTH_ENDPOINTS.LOGOUT)
}
