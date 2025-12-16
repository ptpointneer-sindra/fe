// import { useQuery } from '@tanstack/react-query';
// import { exportExcel, getTicket } from '~/lib/api/services/TicketService';
// import type { FetchTicketQuery } from '~/types/api/ticket';

// export const useExportTicketExcel = (filter: FetchTicketQuery) => {
//     return useQuery({
//         queryFn: () => exportExcel(filter),
//         queryKey: ['excel', filter.perPage, filter.priority, filter.search, filter.status, filter.category, filter.page],
//     });
// };
import { useMutation } from "@tanstack/react-query";
import { exportExcel } from "~/lib/api/services/TicketService";
import type { FetchTicketQuery } from "~/types/api/ticket";

export const useExportTicketExcel = () => {
  return useMutation({
    mutationFn: (filter: FetchTicketQuery) => exportExcel(filter),
  });
};

