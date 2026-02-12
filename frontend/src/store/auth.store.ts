import { create } from 'zustand'
import type { User } from '@/types/auth.types'
import { STORAGE_KEYS } from '@/constants/app'

interface AuthState {
    user: User | null
    token: string | null
    isAuthenticated: boolean
    setAuth: (user: User, token: string) => void
    clearAuth: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    token: localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN),
    isAuthenticated: !!localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN),

    setAuth: (user, token) => {
        localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token)
        localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(user))
        set({ user, token, isAuthenticated: true })
    },

    clearAuth: () => {
        localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN)
        localStorage.removeItem(STORAGE_KEYS.USER_DATA)
        set({ user: null, token: null, isAuthenticated: false })
    },
}))
