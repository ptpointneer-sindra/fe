import { useQuery } from '@tanstack/react-query';
import { getDiscussion } from '~/lib/api/services/DiscussionService';
import { getFaq } from '~/lib/api/services/FaqService';

export const useGetDiscussion = (id: string) => {
    return useQuery({
        queryFn: () => getDiscussion(id),
        queryKey: ['ticket', id, 'discussion'],
    });
};