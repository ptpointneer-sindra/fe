import { useQuery } from "@tanstack/react-query";
import { getGrafikSlaCompliance, getGrafikSlaMonitor } from "~/lib/api/services/GrafikService";
import { getTeknisi } from "~/lib/api/services/TeknisiService";

export const useGrafikSlaCompliance = () => {
  return useQuery({
    queryFn: () => getGrafikSlaCompliance(),
    queryKey: ["compliance"],
  });
};