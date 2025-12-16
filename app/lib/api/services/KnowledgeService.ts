import { client } from "../client";
import type { KnowledgeBase, UpdateKnowledgeBody } from "~/types/api/knowledge";
import type { BaseResponse } from "~/types/api/base";

export const getKnowledge = (params?: any) =>
    client.get<BaseResponse<KnowledgeBase[]>>('/api/knowledge-bases',{ params })
        .then(res => res.data);

export const getKnowledgeById = (id: string) =>
    client.get<BaseResponse<KnowledgeBase>>(`/api/knowledge-bases/${id}`)
        .then(res => res.data);

export const updateKnowledgeById = (id: string, data: UpdateKnowledgeBody) =>
    client.patch(`/api/knowledge-bases/${id}`, data)
        .then(res => res.data);

export const createKnowledge = (formData: FormData) =>
    client.post('/api/knowledge-bases', formData, {
        headers: { "Content-Type": "multipart/form-data" },
    }).then(res => res.data);

export const deleteKnowledge = (id: string) =>
    client.delete(`/api/knowledge-bases/${id}`)
        .then(res => res.data);
