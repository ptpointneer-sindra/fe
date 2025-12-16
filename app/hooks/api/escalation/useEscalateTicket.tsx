import { useMutation } from '@tanstack/react-query';
import { escalateTicket } from '~/lib/api/services/TicketService';

export const useEscalateTicket = () => {
    return useMutation({
        mutationFn: escalateTicket,
        onSuccess: (data) => {
            console.log('Ticket created!', data);
        },
        onError: (error: any) => {
            console.error("Create ticket error:", error.response?.data || error.message);
        },
    });
};
