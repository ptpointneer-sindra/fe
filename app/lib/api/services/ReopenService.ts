import { client } from "../client";
import type { KnowledgeBase } from "~/types/api/knowledge";
import type { BaseResponse } from "~/types/api/base";
import type { Reopen, UpdateReopenBody } from "~/types/api/reopen";
import type { PaginationData } from "~/types/api/pagination";

export const getReopen = () =>
    client.get<PaginationData<Reopen>>('/api/ticket/reopen')
        .then(res => res.data);

export const getReopenById = (id: string) =>
    client.get<Reopen>(`/api/ticket/reopen/${id}`)
        .then(res => res.data);

export const updateReopenById = (id: string, data: UpdateReopenBody) =>
    client.patch(`/api/ticket/reopen/${id}`, data)
        .then(res => res.data);

export const createReopen = (formData: FormData) =>
    client.post('/api/ticket/reopen', formData, {
        headers: { "Content-Type": "multipart/form-data" },
    }).then(res => res.data);
