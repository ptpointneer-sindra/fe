import { client } from "../client";
import type { BaseResponse } from "~/types/api/base";
import type { Category } from "~/types/api/category";

export const getCategory = () =>
    client.get<BaseResponse<Category[]>>('/api/categories')
        .then(res => res.data);

