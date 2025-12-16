import { getRfcDetail } from '~/lib/api/services/RfcService';
import { useQuery } from '@tanstack/react-query';

export const useGetRfcDetail = (id: string | number) => {
    return useQuery({
        queryFn: () => getRfcDetail(id),
        queryKey: ['rfc', 'active'],
    });
};
