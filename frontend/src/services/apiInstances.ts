import { useUserStore, type UserData } from '@/stores/user-store'
import axios from 'axios'
import { AUTH_ENDPOINTS } from './endpoints'

export const publicApi = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

export const privateApi = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
})

privateApi.interceptors.request.use((request) => {
  const accessToken = useUserStore.getState().userData?.accessToken
  if (accessToken) {
    request.headers['Authorization'] = `Bearer ${accessToken}`
  }
  return request
})

privateApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config
    if (error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true
      try {
        const response = await axios.post<UserData>('/api' + AUTH_ENDPOINTS.REFRESH, undefined, {
          withCredentials: true,
        })
        useUserStore.getState().setUserData(response.data)
        privateApi.defaults.headers.common['Authorization'] = `Bearer ${response.data.accessToken}`
        return privateApi(originalRequest)
      } catch (error) {
        useUserStore.getState().logout()
        window.location.href = '/login'
        return Promise.reject(error)
      }
    }
    return Promise.reject(error)
  },
)
