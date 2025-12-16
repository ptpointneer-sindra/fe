import { client } from "~/lib/api/client";

export const sendRating = (id: string, data: { rating: number; feedback?: string }) =>
    client.post(`/api/ticket/feedback`, {...data, ticket_id: parseInt(id)})
        .then((res) => res.data);