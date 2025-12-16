import type { PaginationResponse } from "~/types/api/pagination";
import { client } from "../client";
import type {
  EscalateTicketBody,
  FetchApprovalQuery,
  FetchTicketQuery,
  Ticket,
  UpdateTicketEscalationBody,
  UpdateTicketParams,
} from "~/types/api/ticket";
import type { BaseResponse } from "~/types/api/base";

export const createTicketLog = (formData: any) =>
  client
    .post("/api/ticket/logs", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
    .then((res) => res.data);
