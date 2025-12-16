import { forgotPassword } from '~/lib/api/services/AuthService';
import { useMutation } from '@tanstack/react-query';

export const useForgotPassword = () => {
    return useMutation({
        mutationFn: forgotPassword,
        onError: (error: any) => {
            console.error('Login error:', error.response?.data || error.message);
        },
    });
};
