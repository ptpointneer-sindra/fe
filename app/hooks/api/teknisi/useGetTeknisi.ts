import { useQuery } from "@tanstack/react-query";
import { getTeknisi } from "~/lib/api/services/TeknisiService";

export const useGetTeknisi = (param:any) => {
  return useQuery({
    queryFn: () => getTeknisi(param),
    queryKey: ["teknisi"],
  });
};