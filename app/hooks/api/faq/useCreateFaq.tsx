import { useMutation, useQuery } from '@tanstack/react-query';
import { createFaq, getFaq } from '~/lib/api/services/FaqService';

export const useCreateFaq = () => {
    return useMutation({
        mutationFn: createFaq,
        onSuccess: (data) => {
            console.log('Ticket created!', data);
        },
        onError: (error: any) => {
            console.error("Create ticket error:", error.response?.data || error.message);
        },
    });
};
