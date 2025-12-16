import { create } from "zustand";
import { getProfile } from "~/lib/api/services/AuthService";

interface User {
    id: number;
    name: string;
    email: string;
    otp: string | null;
    otp_expires_at: string | null;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    role: 'user' | 'admin-opd' | 'admin-kota' | 'admin-bidang' | 'admin-seksi' | 'teknisi';
}

interface UserState {
    user: User | null;
    loading: boolean;
    fetchUser: () => Promise<void>;
    logout: () => void;
}

export const useUserStore = create<UserState>((set) => ({
    user: null,
    loading: true,

    fetchUser: async () => {
        try {
            const res = await getProfile()

            set({
                user: res, // langsung simpan user
                loading: false,
            });
        } catch (err) {
            set({
                user: null,
                loading: false,
            });
        }
    },

    logout: () => {
        set({ user: null });
    },
}));
