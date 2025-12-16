import type { Reporter } from "./ticket";

export interface KnowledgeBase {
    id: number;
    author_id: number;
    category_id: number;
    author?: Reporter;
    category?: any;
    brief: string;
    title: string;
    slug: string;
    image_url?: string;
    content: string;
    is_published: boolean;
    published_at: Date;
    created_at: Date;
    updated_at: Date;
}

export interface CreateKnowledgeBody {
    category_id?: number;
    brief?: string;
    title?: string;
    content?: string;
    isPublished?: boolean;
    image?: File;
}

export interface UpdateKnowledgeBody {
    category_id?: number;
    title?: string;
    content?: string;
    is_published?: boolean;
    image?: File;
}