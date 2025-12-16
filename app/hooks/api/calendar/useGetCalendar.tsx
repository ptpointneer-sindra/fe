import { useQuery } from '@tanstack/react-query';
import { getCalendar } from '~/lib/api/services/CalendarService';

export const useGetCalendar = (month: number, year: number) => {
    return useQuery({
        queryFn: () => getCalendar(month + 1, year),
        queryKey: ['calendar', month + 1, year],
    });
};