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

export const getTicket = (filter: FetchTicketQuery) =>
  client
    .get<
      PaginationResponse<Ticket>
    >("/api/ticket", { params: { per_page: filter.perPage, ...filter } })
    .then((res) => res.data);

export const getTicketById = (id: string) =>
  client.get(`/api/ticket/${id}`).then((res) => res.data);

export const ticketCount = () =>
  client.get("/api/ticket/counts").then((res) => res.data);

export const updateTicketById = (id: string, data: UpdateTicketParams) =>
  client.patch(`/api/ticket/${id}`, data).then((res) => res.data);

export const getTicketCategory = () =>
  client.get("/api/ticket/categories").then((res) => res.data);

export const getTicketReport = () => {
  return client.get<any>("/api/tickets/reports/count").then((res) => res.data);
};


export const createTicket = (formData: FormData) =>
  client
    .post("/api/ticket", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    })
    .then((res) => res.data);

export const getTicketEscalations = (filter: FetchApprovalQuery) =>
  client
    .get(`/api/ticket-escalates`, {
      params: { per_page: filter.perPage, page: filter?.page },
    })
    .then((res) => res.data);

export const escalateTicket = (body: EscalateTicketBody) =>
  client
    .post(`/api/ticket-escalates`, {
      ticket_id: body.ticketId,
      destination: body.destination,
      description: body.description,
    })
    .then((res) => res.data);

export const editEscalateTicket = (
  id: number,
  body: UpdateTicketEscalationBody
) => client.patch(`/api/ticket-escalates/${id}`, body).then((res) => res.data);

export const exportExcel = (filter: any) =>
  client
    .get("/api/ticket/export/excel", {
      params: filter,
      responseType: "blob",
    })
    .then((res) => res.data);
