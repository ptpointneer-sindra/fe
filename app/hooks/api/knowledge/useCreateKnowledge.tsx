import { useMutation } from '@tanstack/react-query';
import { createKnowledge } from '~/lib/api/services/KnowledgeService';

export const useCreateKnowledge = () => {
    return useMutation({
        mutationFn: createKnowledge,
        onSuccess: (data) => {
            console.log('Ticket created!', data);
        },
        onError: (error: any) => {
            console.error("Create ticket error:", error.response?.data || error.message);
        },
    });
};
