import { verifyOtp } from '~/lib/api/services/AuthService';
import { useMutation } from '@tanstack/react-query';

export const useVerifyOtp = () => {
    return useMutation({
        mutationFn: verifyOtp,
        onError: (error: any) => {
            console.error('Login error:', error.response?.data || error.message);
        },
    });
};
