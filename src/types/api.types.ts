export interface ApiErrorPayload {
  statusCode?: number;
  message?: string | string[];
  error?: string;
  timestamp?: string;
  details?: string | string[];
}

export interface ApiItemResponse<T> {
  message?: string;
  data: T;
}

export interface ApiListResponse<T> {
  total: number;
  data: T[];
}

export class ApiError extends Error {
  public readonly status: number;
  public readonly code?: string;
  public readonly details?: string | string[];

  constructor(
    message: string,
    status: number,
    code?: string,
    details?: string | string[],
  ) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}
