export interface PaginationMeta {
  next_cursor?: number | null;
  per_page: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}
