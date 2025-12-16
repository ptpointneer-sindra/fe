import { useMutation } from '@tanstack/react-query';
import { updateKnowledgeById } from '~/lib/api/services/KnowledgeService';

export const useUpdateKnowledge = () => {
    return useMutation({
        mutationFn: ({ id, isPublished }: { id: string, isPublished: boolean }) => updateKnowledgeById(id, { is_published: isPublished }),
        onSuccess: (data) => {
            console.log('Ticket created!', data);
        },
        onError: (error: any) => {
            console.error("Create ticket error:", error.response?.data || error.message);
        },
    });
};
