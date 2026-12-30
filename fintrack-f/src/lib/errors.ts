import { ApiError } from './apiClient';

// Convierte cualquier error en un mensaje para la persona
export function errorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.status === 401) return 'Tu sesión venció. Sal y vuelve a entrar';
    if (error.status >= 500) return 'El servidor tuvo un problema. Inténtalo de nuevo';
    return error.message;
  }
  return 'No pudimos conectar con el servidor. Revisa tu conexión e inténtalo de nuevo';
}
