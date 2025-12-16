import { useMutation } from "@tanstack/react-query";
import { createTicketLog } from "~/lib/api/services/TicketLogService";

export const useCreateTicketLog = () => {
  return useMutation({
    mutationFn: createTicketLog,
    onSuccess: (data) => {
      console.log("Ticket log created!", data);
    },
    onError: (error: any) => {
      console.error(
        "Create ticket error:",
        error.response?.data || error.message
      );
    },
  });
};
