import { useQuery } from '@tanstack/react-query';
import { getReopen } from '~/lib/api/services/ReopenService';

export const useGetReopen = () => {
    return useQuery({
        queryFn: () => getReopen(),
        queryKey: ['reopens'],
    });
};
