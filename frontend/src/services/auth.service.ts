import apiClient from './api'
import { API_ENDPOINTS } from '@/constants/api'
import type { LoginRequest, RegisterRequest, AuthResponse } from '@/types/auth.types'

export const authService = {
    login: async (credentials: LoginRequest): Promise<AuthResponse> => {
        const response = await apiClient.post(API_ENDPOINTS.AUTH.LOGIN, credentials)
        return response.data
    },

    register: async (data: RegisterRequest): Promise<AuthResponse> => {
        const response = await apiClient.post(API_ENDPOINTS.AUTH.REGISTER, data)
        return response.data
    },

    logout: async (): Promise<void> => {
        await apiClient.post(API_ENDPOINTS.AUTH.LOGOUT)
    },
}
