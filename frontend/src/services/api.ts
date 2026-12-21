/**
 * Reusable Fetch-based API client for the Yogyata FastAPI backend.
 * Reads the base URL from VITE_API_BASE_URL so environments stay configurable.
 */

const DEFAULT_API_BASE_URL = 'http://localhost:8000/api/v1';

export const API_BASE_URL: string = (
  import.meta.env.VITE_API_BASE_URL?.trim() || DEFAULT_API_BASE_URL
).replace(/\/+$/, '');

export interface HealthResponse {
  status: string;
  application: string;
  version: string;
  database?: string | null;
}

export interface SystemInfoResponse {
  application: string;
  version: string;
  environment: string;
  api_version: string;
  database_connected: boolean;
  database_error: string | null;
  ai_services_status: string;
}

export class ApiError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}

export async function apiRequest<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  const response = await fetch(`${API_BASE_URL}${normalizedPath}`, {
    ...options,
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
  });

  if (!response.ok) {
    let message = `Request failed with status ${response.status}`;
    let code: string | undefined;
    try {
      const errorBody = (await response.json()) as {
        error?: { code?: string; message?: string };
      };
      if (errorBody?.error?.message) message = errorBody.error.message;
      if (errorBody?.error?.code) code = errorBody.error.code;
    } catch {
      // Ignore non-JSON error payloads
    }
    throw new ApiError(message, response.status, code);
  }

  return (await response.json()) as T;
}

export function fetchHealth(signal?: AbortSignal): Promise<HealthResponse> {
  return apiRequest<HealthResponse>('/health', { method: 'GET', signal });
}

export function fetchSystemInfo(signal?: AbortSignal): Promise<SystemInfoResponse> {
  return apiRequest<SystemInfoResponse>('/system/info', { method: 'GET', signal });
}
