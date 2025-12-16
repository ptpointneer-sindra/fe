import { useMutation } from '@tanstack/react-query';
import { createTicket } from '~/lib/api/services/TicketService';

export const useCreateTicket = () => {
    return useMutation({
        mutationFn: createTicket,
        onSuccess: (data) => {
            console.log('Ticket created!', data);
        },
        onError: (error: any) => {
            console.error("Create ticket error:", error.response?.data || error.message);
        },
    });
};
