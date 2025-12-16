import { useQuery } from '@tanstack/react-query';
import { getTicket, getTicketReport } from '~/lib/api/services/TicketService';
import type { FetchTicketQuery } from '~/types/api/ticket';

export const useGetTicketReportCount = () => {
    return useQuery({
        queryFn: () => getTicketReport(),
        queryKey: ['tickets', 'report'],
    });
};
