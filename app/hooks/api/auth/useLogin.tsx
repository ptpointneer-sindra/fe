import { login } from '~/lib/api/services/AuthService';
import { useMutation } from '@tanstack/react-query';

export const useLogin = () => {
    return useMutation({
        mutationFn: login,
        onSuccess: async (data) => {
            // if (data?.token) {
            //     await localStorage.setItem('token', data.token);
            // }
        },
        onError: (error: any) => {
            console.error('Login error:', error.response?.data || error.message);
        },
    });
};
