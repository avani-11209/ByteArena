import apiClient from './client'
import type { Submission, PaginatedResponse, SubmissionFilters } from '@/types'

export interface SubmitPayload {
  problem_id: string
  language: string
  code: string
}

export const submissionsApi = {
  submit: async (payload: SubmitPayload): Promise<Submission> => {
    const res = await apiClient.post<Submission>('/submissions', payload)
    return res.data
  },

  list: async (filters: SubmissionFilters = {}): Promise<PaginatedResponse<Submission>> => {
    const res = await apiClient.get<PaginatedResponse<Submission>>('/submissions', {
      params: filters,
    })
    return res.data
  },

  getById: async (id: string): Promise<Submission> => {
    const res = await apiClient.get<Submission>(`/submissions/${id}`)
    return res.data
  },
}
