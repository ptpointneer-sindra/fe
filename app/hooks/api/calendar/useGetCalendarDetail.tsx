import { useQuery } from "@tanstack/react-query";
import { getCalendarDetail } from "~/lib/api/services/CalendarService";

export const useGetCalendarDetail = (date: string) => {
  return useQuery({
    queryKey: ["calendar-detail", date],
    queryFn: () => getCalendarDetail(date),
    enabled: !!date,
  });
};
