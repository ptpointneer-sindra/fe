import { client } from "../client";
import type { BaseResponse } from "~/types/api/base";
import type { CreateFaqParams, Faq, UpdateFaqParams } from "~/types/api/faq";

export const getFaq = () =>
    client.get<BaseResponse<Faq[]>>('/api/faqs')
        .then(res => res.data);

export const getFaqById = (id: string) =>
    client.get(`/api/faqs/${id}`)
        .then(res => res.data);

export const updateFaq = (id: string, data: UpdateFaqParams) =>
    client.patch(`/api/faqs/${id}`, data)
        .then(res => res.data);

export const deleteFaq = (id: string) =>
    client.delete(`/api/faqs/${id}`)
        .then(res => res.data);

export const createFaq = (data: CreateFaqParams) =>
    client.post('/api/faqs', data)
        .then(res => res.data);
