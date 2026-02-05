// API response type
export type ApiResponse<T> = {
  code: number;
  message: string;
  result?: T;
};

// Page response type
export type PageResponse<T> = {
  currentPages: number;
  pageSizes: number;
  totalPages: number;
  totalElements: number;
  data: T[];
};
