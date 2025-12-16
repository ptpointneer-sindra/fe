import { useQuery } from '@tanstack/react-query';
import { getFaq } from '~/lib/api/services/FaqService';

export const useGetFaq = () => {
    return useQuery({
        queryFn: getFaq,
        queryKey: ['faq'],
    });
};