import { useMutation } from '@tanstack/react-query';
import { updateReopenById } from '~/lib/api/services/ReopenService';
import type { UpdateReopenBody } from '~/types/api/reopen';

export const useUpdateReopen = () => {
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdateReopenBody }) =>
            updateReopenById(id, data),

        onSuccess: (data) => {
            console.log("Ticket updated!", data);
        },

        onError: (error: any) => {
            console.error("Update ticket error:", error.response?.data || error.message);
        },
    });
};