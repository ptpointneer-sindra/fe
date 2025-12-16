import { useQuery } from '@tanstack/react-query';
import { getTicketCategory } from '~/lib/api/services/TicketService';

export const useGetTicketCategory = () => {
    return useQuery({
        queryFn: getTicketCategory,
        queryKey: ['ticket', 'categories'],
    });
};
