import { useQuery } from '@tanstack/react-query';
import { getKnowledge, getKnowledgeById } from '~/lib/api/services/KnowledgeService';

export const useGetKnowledgeDetail = (id: string) => {
    return useQuery({
        queryFn: () => getKnowledgeById(id),
        queryKey: ['knowledge', id],
    });
};
