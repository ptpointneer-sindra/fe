import { getRfc } from '~/lib/api/services/RfcService';
import { useQuery } from '@tanstack/react-query';

export const useGetRfc = () => {
    return useQuery({
        queryFn: getRfc,
        queryKey: ['rfc', 'active'],
    });
};
