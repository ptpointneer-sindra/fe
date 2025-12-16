import { useQuery } from "@tanstack/react-query";
import { getKnowledge } from "~/lib/api/services/KnowledgeService";

export const useGetKnowledge = (params: any) => {
  return useQuery({
    queryFn: () => getKnowledge(params),
    queryKey: [
      "knowledge",
      params?.is_published,
      params?.limit,
      params?.category_id,
      params?.search,
    ],
  });
};
