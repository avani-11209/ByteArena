import apiClient from './client'
import type { LeaderboardEntry, PaginatedResponse, LeaderboardFilters } from '@/types'

export const leaderboardApi = {
  list: async (filters: LeaderboardFilters = {}): Promise<PaginatedResponse<LeaderboardEntry>> => {
    const res = await apiClient.get<PaginatedResponse<LeaderboardEntry>>('/leaderboard', {
      params: filters,
    })
    return res.data
  },
}
