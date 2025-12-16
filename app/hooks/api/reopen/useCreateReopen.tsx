import { useMutation } from '@tanstack/react-query';
import { createReopen } from '~/lib/api/services/ReopenService';

export const useCreateReopen = () => {
    return useMutation({
        mutationFn: createReopen,
        onSuccess: (data) => {
            console.log('Ticket created!', data);
        },
        onError: (error: any) => {
            console.error("Create ticket error:", error.response?.data || error.message);
        },
    });
};
