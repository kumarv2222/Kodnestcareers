import apiClient from './api'
import { API_ENDPOINTS } from '@/constants/api'
import type { Job, JobApplication } from '@/types/job.types'

export const jobService = {
    getJobs: async (): Promise<Job[]> => {
        const response = await apiClient.get(API_ENDPOINTS.JOBS.LIST)
        return response.data
    },

    getJobById: async (id: string): Promise<Job> => {
        const response = await apiClient.get(API_ENDPOINTS.JOBS.DETAIL(id))
        return response.data
    },

    applyToJob: async (jobId: string): Promise<JobApplication> => {
        const response = await apiClient.post(API_ENDPOINTS.JOBS.APPLY(jobId))
        return response.data
    },

    getApplications: async (): Promise<JobApplication[]> => {
        const response = await apiClient.get(API_ENDPOINTS.JOBS.APPLICATIONS)
        return response.data
    },
}
