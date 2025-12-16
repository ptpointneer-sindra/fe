import type { Ticket } from "./ticket";

export interface Reopen {
    id: number;
    ticket_id: number;
    reason: string;
    detail: string;
    attachment: string;
    status: 'pending' | 'approved' | 'rejected';
    ticket?: Ticket;
}

export interface UpdateReopenBody {
    ticket_id?: number;
    reason?: string;
    detail?: string;
    status?: 'pending' | 'approved' | 'rejected';
}