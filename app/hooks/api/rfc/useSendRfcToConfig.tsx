import { getRfc, sendRfcToConfig, updateRfc } from '~/lib/api/services/RfcService';
import { useMutation, useQuery } from '@tanstack/react-query';
import type { UpdateRfcBody } from '~/types/api/rfc';

export const useSendRfcToConfig = () => {
    return useMutation({
        mutationFn: (id: string) => sendRfcToConfig(id),
    });
};
