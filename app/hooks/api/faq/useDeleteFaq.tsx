import { useMutation, useQuery } from '@tanstack/react-query';
import { createFaq, deleteFaq, getFaq } from '~/lib/api/services/FaqService';

export const useDeleteFaq = () => {
    return useMutation({
        mutationFn: (id: any) => deleteFaq(id),
        onSuccess: (data) => {
            console.log('Ticket created!', data);
        },
        onError: (error: any) => {
            console.error("Create ticket error:", error.response?.data || error.message);
        },
    });
};
