
import { useMutation } from "@tanstack/react-query";
import { sendRating } from "~/lib/api/services/FeedbackService";

export const useSendFeedback = () => {
  return useMutation({
    mutationFn: ({
      id,
      rating,
      feedback,
    }: {
      id: string;
      rating: number;
      feedback?: string;
    }) => sendRating(id, { rating, feedback }),
  });
};
