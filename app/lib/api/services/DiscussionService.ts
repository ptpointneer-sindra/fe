import { client } from "../client";
import type { Discussion } from "~/types/api/ticket";

export const getDiscussion = (id: string) =>
    client.get<Discussion[]>(`/api/ticket/${id}/discussions`)
        .then(res => res.data);

export const sendDiscussion = (id: string, formData: FormData) =>
    client.post(`/api/ticket/${id}/discussions`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
        .then(res => res.data);
