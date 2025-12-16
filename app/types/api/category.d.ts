export interface Category {
    id: number
    name: string
    slug: string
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