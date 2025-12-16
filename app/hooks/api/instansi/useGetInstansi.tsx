import { useQuery } from '@tanstack/react-query';
import { getInstansi } from '~/lib/api/services/InstansiService';

export const useGetInstansi = () => {
    return useQuery({
        queryFn: getInstansi,
        queryKey: ['instansi'],
    });
};
