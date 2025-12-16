import { register } from '~/lib/api/services/AuthService';
import { useAuthStore } from '~/stores/useAuthStore';
import { useMutation } from '@tanstack/react-query';

export const useRegister = () => {
    const setRegisterData = useAuthStore((state) => state.setRegisterData);

    return useMutation({
        mutationFn: register,
        onSuccess: async (res) => {
            if (res?.data) {
                setRegisterData(res.data);
            }
        },
        onError: (error: any) => {
            console.error('Login error:', error.response?.data || error.message);
        },
    });
};
