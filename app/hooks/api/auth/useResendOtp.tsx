import { checkOtpForgotPassword } from '~/lib/api/services/AuthService';
import { useMutation } from '@tanstack/react-query';

export const useCheckOtpPassword = () => {
    return useMutation({
        mutationFn: checkOtpForgotPassword,
        onError: (error: any) => {
            console.error('Login error:', error.response?.data || error.message);
        },
    });
};
