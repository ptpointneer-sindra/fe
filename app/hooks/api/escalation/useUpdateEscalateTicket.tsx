import { useMutation } from '@tanstack/react-query';
import { editEscalateTicket } from '~/lib/api/services/TicketService';
import type { UpdateTicketEscalationBody } from '~/types/api/ticket';

export const useUpdateEscalateTicket = () => {
    return useMutation({
        mutationFn: ({ id, body }: { id: number, body: UpdateTicketEscalationBody }) => editEscalateTicket(id, body),
        onSuccess: (data) => {
            console.log('Ticket created!', data);
        },
        onError: (error: any) => {
            console.error("Create ticket error:", error.response?.data || error.message);
        },
    });
};
