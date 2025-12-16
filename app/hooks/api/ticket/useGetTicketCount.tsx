import { useQuery } from '@tanstack/react-query';
import { ticketCount } from '~/lib/api/services/TicketService';

export const useGetTicketCount = () => {
    return useQuery({
        queryFn: ticketCount,
        queryKey: ['tickets', 'counts'],
    });
};
