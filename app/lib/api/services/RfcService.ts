import type { BaseResponse } from "~/types/api/base";
import type { CreateRfcBody, Rfc, UpdateRfcBody } from "~/types/api/rfc";
import { client } from "../client";

export const getRfc = () =>
    client.get<BaseResponse<Rfc[]>>('/api/request-changes')
        .then(res => res.data);

export const getRfcDetail = (id: string | number) =>
    client.get<BaseResponse<Rfc>>(`/api/request-changes/${id}`)
        .then(res => res.data);

export const createRfc = (body: CreateRfcBody) => {
    const formData = new FormData;
    formData.append('ticket_id', `${body.ticket_id}`);
    formData.append('description', body.description);

    body.attachments.forEach((file) => {
        formData.append('attachments[]', file);
    });

    return client.post(`/api/request-changes`, formData, { headers: { 'Content-Type': 'multipart/form-data' } })
        .then(res => res.data);
}

export const updateRfc = (id: string, body: UpdateRfcBody) => {
    return client.put(`/api/request-changes/${id}`, body)
        .then(res => res.data);
}

export const sendRfcToConfig = (id: string) => {
    return client.post(`/api/request-changes/${id}/send`)
        .then(res => res.data);
}