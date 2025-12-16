import { useQuery } from '@tanstack/react-query';
import { getTicketEscalations } from '~/lib/api/services/TicketService';
import type { FetchApprovalQuery } from '~/types/api/ticket';

export const useGetTicketEscalations = (filter: FetchApprovalQuery) => {
    return useQuery({
        queryFn: () => getTicketEscalations(filter),
        queryKey: ['escalations', filter.perPage, filter.priority, filter.search, filter.status, filter.category, filter.page],
    });
};
