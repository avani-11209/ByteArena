import apiClient from './client'
import type { LoginRequest, RegisterRequest, TokenPair, User } from '@/types'

export const authApi = {
  login: async (data: LoginRequest): Promise<TokenPair> => {
    const res = await apiClient.post<TokenPair>('/auth/login', data)
    return res.data
  },

  register: async (data: RegisterRequest): Promise<User> => {
    const res = await apiClient.post<User>('/auth/register', data)
    return res.data
  },

  refresh: async (refreshToken: string): Promise<TokenPair> => {
    const res = await apiClient.post<TokenPair>('/auth/refresh', { refresh_token: refreshToken })
    return res.data
  },

  me: async (): Promise<User> => {
    const res = await apiClient.get<User>('/auth/me')
    return res.data
  },

  logout: async (): Promise<void> => {
    await apiClient.post('/auth/logout')
  },
}
