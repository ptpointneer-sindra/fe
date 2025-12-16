import { useQuery } from '@tanstack/react-query';
import { getTicketById } from '~/lib/api/services/TicketService';

export const useGetTicketDetail = (id: string) => {
    return useQuery({
        queryFn: () => getTicketById(id),
        queryKey: ['tickets', id],
    });
};
