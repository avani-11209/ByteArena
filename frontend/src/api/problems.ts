import apiClient from './client'
import type { Problem, ProblemListItem, PaginatedResponse, ProblemFilters } from '@/types'

export const problemsApi = {
  list: async (filters: ProblemFilters = {}): Promise<PaginatedResponse<ProblemListItem>> => {
    const res = await apiClient.get<PaginatedResponse<ProblemListItem>>('/problems', {
      params: filters,
    })
    return res.data
  },

  getBySlug: async (slug: string): Promise<Problem> => {
    const res = await apiClient.get<Problem>(`/problems/${slug}`)
    return res.data
  },

  getTags: async (): Promise<Array<{ id: string; name: string; slug: string }>> => {
    const res = await apiClient.get('/problems/tags')
    return res.data
  },
}
