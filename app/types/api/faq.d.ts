export interface Faq {
    id: number
    question: string
    answer: string
    is_published: boolean
    created_at: Date
    updated_at: Date
}

export interface CreateFaqParams {
    question: string,
    answer: string
    is_published: boolean
}

export interface UpdateFaqParams {
    question?: string
    answer?: string
    is_published?: boolean
}