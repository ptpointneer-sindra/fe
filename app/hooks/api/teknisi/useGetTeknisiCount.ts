import { useQuery } from "@tanstack/react-query";
import { getTeknisiCount } from "~/lib/api/services/TeknisiService";

export const useGetTeknisiCount = () => {
  return useQuery({
    queryFn: () => getTeknisiCount(),
    queryKey: ["teknisiCount"],
  });
};