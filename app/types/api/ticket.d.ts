export interface Ticket {
  id: number;
  asset_uuid: string;
  reporter_id: number;
  ticket_category_id: number;
  instansi_id: number;
  priority: string;
  code: string;
  type: string | null;
  title: string;
  description: string;
  status: string;
  resolved_at: string | null;
  deadline_at: string | null;
  created_at: string;
  updated_at: string;
  reporter?: Reporter;
  category?: TicketCategory;
  assignees?: Assignee[];
  attachments?: Attachment[];
  instansi?: Instansi;
  feedback?: Feedback;
  log?: Log[];
}

export interface TicketCategory {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
}

export interface Reporter {
  id: number;
  role: string;
  name: string;
  email: string;
  otp: string | null;
  otp_expires_at: string | null;
  email_verified_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface Discussion {
  id: number;
  ticket_id: string;
  user_id: string;
  message: string;
  created_at: Date;
  updated_at: Date;
  attachments?: DiscussionAttachment[];
  user?: Reporter;
}

export interface DiscussionAttachment {
  id: number;
  discussion_id: string;
  file_path: string;
  file_name: string;
  mime_type: string;
  created_at: string;
  updated_at: string;
}

export interface Feedback {
  feedback: string;
  rating: number;
}

export interface Assignee {
  id: number;
  name: string;
  email: string;
}

export interface Attachment {
  id: number;
  ticket_id: number;
  file_path: string;
  file_name: string;
  mime_type: string;
  created_at: string;
  updated_at: string;
}

export interface Instansi {
  id: number;
  name: string;
  status: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface Log {
  id: number;
  ticket_id: number;
  user_id: number;
  name: string;
  desc: string;
  time_at: string;
  created_at: Date;
  updated_at: Date;
}

export interface FetchTicketQuery {
  perPage: number;
  priority: string;
  search: string;
  status: string;
  category: string;
  page?: number;
}

export interface UpdateTicketParams {
  title?: string; // sometimes|required
  description?: string | null; // nullable
  status?: "open" | "in_progress" | "resolved" | "closed";
  type?: "incident" | "service_request"; // sometimes
  assignees?: number[]; // array of user IDs
  attachments?: File[]; // attachments.* file
}

export interface EscalateTicketBody {
  ticketId: number;
  description?: string;
  destination?: "seksi" | "bidang" | "kota" | "opd";
}

export interface UpdateTicketEscalationBody {
  description?: string;
  status?: "pending" | "approve" | "rejected";
}

export interface FetchApprovalQuery {
  perPage: number;
  priority: string;
  search: string;
  status: string;
  category: string;
  page?: number;
}
