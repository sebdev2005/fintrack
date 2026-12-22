
import { supabase } from './supabase';

const rawBaseUrl = import.meta.env.VITE_API_URL;

if (!rawBaseUrl) {
  throw new Error('Falta la variable de entorno: VITE_API_URL');
}

// Quita barras finales para no terminar con "//" al unir la ruta
const BASE_URL = rawBaseUrl.replace(/\/+$/, '');

export interface ErrorResponse {
  status: number;
  message: string;
  timestamp: string;
}

export class ApiError extends Error {
  public readonly status: number;
  public readonly timestamp: string;
  public readonly data?: ErrorResponse;

  constructor(status: number, message: string, timestamp?: string, data?: ErrorResponse) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.timestamp = timestamp || new Date().toISOString();
    this.data = data;

    Object.setPrototypeOf(this, ApiError.prototype);
  }
}

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  // El token se pide a Supabase en cada llamada: así siempre es el vigente
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;

  const headers = new Headers(init?.headers);

  if (!(init?.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const url = `${BASE_URL}${path.startsWith('/') ? path : `/${path}`}`;
  const response = await fetch(url, {
    ...init,
    headers,
  });

  if (!response.ok) {
    let errorData: ErrorResponse | undefined;
    try {
      errorData = await response.json();
    } catch {
      // Fallback por si el error viene de un proxy o filtro antes de llegar a tu @RestControllerAdvice
    }

    if (response.status === 401) {
      console.warn('No autorizado o sesión expirada');
    }

    throw new ApiError(
      errorData?.status ?? response.status,
      errorData?.message ?? `Error HTTP ${response.status}: ${response.statusText}`,
      errorData?.timestamp,
      errorData
    );
  }

  if (response.status === 204 || response.headers.get('content-length') === '0') {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}