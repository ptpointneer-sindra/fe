import { useQuery } from '@tanstack/react-query';
import { getActiveAsset } from '~/lib/api/services/AssetService';

export const useGetActiveAsset = () => {
    return useQuery({
        queryFn: getActiveAsset,
        queryKey: ['assets', 'active'],
    });
};
