import { useQuery } from '@tanstack/react-query';
import { getCategory } from '~/lib/api/services/CategoryService';

export const useGetCategory = () => {
    return useQuery({
        queryFn: getCategory,
        queryKey: ['category'],
    });
};