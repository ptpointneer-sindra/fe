import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export interface RegisterUser {
    id: number
    name: string
    email: string
    otp: string
    otp_expires_at: string
}

export interface ForgotData {
    email: string
    otp: string
    otp_expires_at: string
}

interface AuthState {
    registerData: RegisterUser | null
    setRegisterData: (data: RegisterUser) => void
    clearRegisterData: () => void
    isOtpActive: () => boolean

    forgotData: ForgotData | null
    setForgotData: (data: ForgotData) => void
    clearForgotData: () => void
    isForgotOtpActive: () => boolean
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            registerData: null,

            setRegisterData: (data) => set({ registerData: data }),
            clearRegisterData: () => set({ registerData: null }),
            isOtpActive: () => {
                const data = get().registerData
                if (!data?.otp_expires_at) return false
                return new Date() < new Date(data.otp_expires_at)
            },

            forgotData: null,
            setForgotData: (data) => set({ forgotData: data }),
            clearForgotData: () => set({ forgotData: null }),
            isForgotOtpActive: () => {
                const data = get().forgotData
                if (!data?.otp_expires_at) return false
                return new Date() < new Date(data.otp_expires_at)
            },
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                registerData: state.registerData,
                forgotData: state.forgotData,
            }),
        }
    )
)