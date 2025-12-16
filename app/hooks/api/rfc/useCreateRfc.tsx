import { createRfc } from '~/lib/api/services/RfcService';
import { useMutation } from '@tanstack/react-query';
import type { CreateRfcBody } from '~/types/api/rfc';

export const useCreateRfc = () => {
    return useMutation({
        mutationFn: (body: CreateRfcBody) => createRfc(body),
    });
};
