import { resetPassword } from '~/lib/api/services/AuthService';
import { useMutation } from '@tanstack/react-query';

export const useResetPassword = () => {
    return useMutation({
        mutationFn: resetPassword,
        onError: (error: any) => {
            console.error('Login error:', error.response?.data || error.message);
        },
    });
};
