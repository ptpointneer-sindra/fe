import { useMutation } from '@tanstack/react-query';
import { createKnowledge, deleteKnowledge } from '~/lib/api/services/KnowledgeService';

export const useDeleteKnowledge = () => {
    return useMutation({
        mutationFn: (id: string) => deleteKnowledge(id),
        onSuccess: (data) => {
            console.log('Ticket created!', data);
        },
        onError: (error: any) => {
            console.error("Create ticket error:", error.response?.data || error.message);
        },
    });
};
