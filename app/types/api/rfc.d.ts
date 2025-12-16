import { Reporter, Ticket } from "./ticket";

export interface Rfc {
  id: number;
  ticket_id: string;
  reporter_id: string;
  asset_uuid: string;
  ci_code?: string;
  description: string;
  status: "pending" | "closed" | "resolved" | string; // bisa kamu ketatkan lagi
  config_comment?: string;
  requested_at: Date; // ISO datetime
  reviewed_at?: string;
  created_at: Date;
  updated_at: Date;
  ticket?: Ticket;
  reporter?: Reporter;
  attachments?: RfcAttachments[];
}

export interface RfcAttachments {
  id: number,
  request_change_id: string,
  file_path: string,
  created_at: Date,
  updated_at: Date
}

export interface CreateRfcBody {
  ticket_id: number;
  description: string;
  attachments: File[];
}

export interface UpdateRfcBody {
  description?: string;
  status?: string;
  config_comment?: string;
  attachments?: File[];
}