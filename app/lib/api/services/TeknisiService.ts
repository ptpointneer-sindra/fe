import { client } from "../client";
import type { BaseResponse } from "~/types/api/base";
import type { PaginationResponse, Teknisi } from "~/types/api/teknisi";

export const getTeknisi = (filter: any): Promise<any> =>
  client
    .get("/api/get/teknisi", {
      params: {
        per_page: filter.perPage,
        ...filter,
      },
    })
    .then((res) => res.data);

export const getTeknisiCount = () =>
  client.get<any>("/api/teknisi/count").then((res) => res.data);
