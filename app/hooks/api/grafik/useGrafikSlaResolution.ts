import { useQuery } from "@tanstack/react-query";
import { getGrafikSlaCompliance, getGrafikSlaMonitor, getGrafikSlaResolution } from "~/lib/api/services/GrafikService";
import { getTeknisi } from "~/lib/api/services/TeknisiService";

export const useGrafikSlaResolution = () => {
  return useQuery({
    queryFn: () => getGrafikSlaResolution(),
    queryKey: ["resolution"],
  });
};