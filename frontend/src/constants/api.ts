export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

export const API_ENDPOINTS = {
    AUTH: {
        LOGIN: '/auth/login',
        REGISTER: '/auth/register',
        LOGOUT: '/auth/logout',
        REFRESH: '/auth/refresh',
    },
    USERS: {
        PROFILE: '/users/profile',
        UPDATE: '/users/update',
    },
    JOBS: {
        LIST: '/jobs',
        DETAIL: (id: string) => `/jobs/${id}`,
        APPLY: (id: string) => `/jobs/${id}/apply`,
        APPLICATIONS: '/jobs/applications',
    },
    RESUME: {
        UPLOAD: '/resume/upload',
        LIST: '/resume',
        DELETE: (id: string) => `/resume/${id}`,
    },
    NOTIFICATIONS: {
        LIST: '/notifications',
        MARK_READ: (id: string) => `/notifications/${id}/read`,
    },
    READINESS: {
        ASSESSMENT: '/readiness/assessment',
        RESULTS: '/readiness/results',
    },
}
