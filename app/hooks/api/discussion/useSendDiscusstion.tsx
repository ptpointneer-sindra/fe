import { useMutation, useQuery } from '@tanstack/react-query';
import { getDiscussion, sendDiscussion } from '~/lib/api/services/DiscussionService';
import { getFaq } from '~/lib/api/services/FaqService';

export const useSendDiscussion = () => {
    return useMutation({
        mutationFn: ({ id, formData }: { id: string, formData: FormData }) => sendDiscussion(id, formData),
    });
};