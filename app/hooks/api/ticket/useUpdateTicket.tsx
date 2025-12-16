import { useMutation } from '@tanstack/react-query';
import { updateTicketById } from '~/lib/api/services/TicketService';
import type { UpdateTicketParams } from '~/types/api/ticket';

export const useUpdateTicket = () => {
    return useMutation({
        mutationFn: ({ id, data }: { id: string; data: UpdateTicketParams }) =>
            updateTicketById(id, data),

        onSuccess: (data) => {
            console.log("Ticket updated!", data);
        },

        onError: (error: any) => {
            console.error("Update ticket error:", error.response?.data || error.message);
        },
    });
};