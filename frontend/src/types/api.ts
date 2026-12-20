export interface ApiResponse<T> {
  success: true;
  message: string;
  data: T;
  timestamp: string;
}

export interface FieldErrorDetail {
  field: string;
  message: string;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errorCode: string;
  errors: FieldErrorDetail[];
  correlationId: string;
  timestamp: string;
}

export class ApiClientError extends Error {
  public readonly status: number;
  public readonly errorCode: string;
  public readonly errors: FieldErrorDetail[];
  public readonly correlationId?: string;

  constructor(params: {
    message: string;
    status: number;
    errorCode: string;
    errors?: FieldErrorDetail[];
    correlationId?: string;
  }) {
    super(params.message);
    this.name = 'ApiClientError';
    this.status = params.status;
    this.errorCode = params.errorCode;
    this.errors = params.errors ?? [];
    this.correlationId = params.correlationId;
  }
}

