import { useQuery } from "@tanstack/react-query";
import { getGrafikSlaMonitor } from "~/lib/api/services/GrafikService";
import { getTeknisi } from "~/lib/api/services/TeknisiService";

export const useGrafikSlaMonitor = () => {
  return useQuery({
    queryFn: () => getGrafikSlaMonitor(),
    queryKey: ["monitor"],
  });
};