import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { ApiError, type ApiErrorPayload } from '@/types';
import { authStorage } from '@/utils/authStorage';

type UnauthorizedHandler = () => void;

let onUnauthorizedCallback: UnauthorizedHandler | null = null;

export function registerUnauthorizedHandler(handler: UnauthorizedHandler | null): void {
  onUnauthorizedCallback = handler;
}

export const apiClient = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    (import.meta.env.DEV ? '/api' : 'http://localhost:3000'),
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = authStorage.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

function extractServerMessage(payload?: ApiErrorPayload): string | undefined {
  if (!payload) return undefined;

  if (Array.isArray(payload.message)) {
    return payload.message.join(' ');
  }

  return payload.message ?? payload.error;
}

function normalizeAxiosError(error: AxiosError<ApiErrorPayload>): ApiError {
  const status = error.response?.status ?? 0;
  const payload = error.response?.data;
  const serverMessage = extractServerMessage(payload);

  if (status === 401) {
    authStorage.clear();
    onUnauthorizedCallback?.();
    return new ApiError(
      serverMessage || 'Sessão expirada ou credenciais inválidas. Faça login novamente.',
      401,
      'UNAUTHORIZED',
      payload?.details,
    );
  }

  if (status === 403) {
    return new ApiError(
      serverMessage || 'Você não tem permissão para executar esta operação.',
      403,
      'FORBIDDEN',
      payload?.details,
    );
  }

  if (!error.response) {
    return new ApiError(
      'Não foi possível conectar ao servidor da API. Verifique sua conexão.',
      0,
      'NETWORK_ERROR',
    );
  }

  return new ApiError(
    serverMessage || 'Ocorreu um erro inesperado ao processar a solicitação.',
    status,
    payload?.error,
    payload?.details,
  );
}

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError<ApiErrorPayload>(error)) {
      return Promise.reject(normalizeAxiosError(error));
    }
    return Promise.reject(error);
  },
);

export function getApiErrorMessage(
  error: unknown,
  fallback = 'Erro inesperado ao comunicar com a API.',
): string {
  if (error instanceof ApiError) {
    return error.message;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return fallback;
}
