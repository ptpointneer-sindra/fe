import { getRfc, updateRfc } from '~/lib/api/services/RfcService';
import { useMutation, useQuery } from '@tanstack/react-query';
import type { UpdateRfcBody } from '~/types/api/rfc';

export const useUpdateRfc = () => {
    return useMutation({
        mutationFn: ({id, body}: {id: string, body: UpdateRfcBody}) =>updateRfc(id, body),
    });
};
