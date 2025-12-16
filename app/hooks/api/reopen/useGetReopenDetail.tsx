import { useQuery } from '@tanstack/react-query';
import { getReopenById } from '~/lib/api/services/ReopenService';

export const useGetReopenDetail = (id: string) => {
    return useQuery({
        queryFn: () => getReopenById(id),
        queryKey: ['reopen', id],
    });
};
