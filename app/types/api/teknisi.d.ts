export interface Teknisi {
  id: number;
  name: string;
  role: "teknisi";
  tickets_today: number;
  quota: string;
  remaining: number;
  rating_today: number;
  status: string;
}

export interface PaginationResponse<T> {
  current_page: number;
  data: T[];
  last_page: number;
  per_page: number;
  total: number;
}

export interface BaseResponse<T> {
  message: string;
  data: T;
}
