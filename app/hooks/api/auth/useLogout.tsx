import { logout } from '~/lib/api/services/AuthService';
import { useMutation } from '@tanstack/react-query';

export const useLogout = () => {
    return useMutation({
        mutationFn: logout,
        onSuccess: async (data) => {
        },
        onError: (error: any) => {
            console.error('Login error:', error.response?.data || error.message);
        },
    });
};
