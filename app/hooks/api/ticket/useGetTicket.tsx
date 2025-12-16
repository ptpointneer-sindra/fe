import { useQuery } from '@tanstack/react-query';
import { getTicket } from '~/lib/api/services/TicketService';
import type { FetchTicketQuery } from '~/types/api/ticket';

export const useGetTicket = (filter: FetchTicketQuery) => {
    return useQuery({
        queryFn: () => getTicket(filter),
        queryKey: ['tickets', filter.perPage, filter.priority, filter.search, filter.status, filter.category, filter.page],
    });
};
