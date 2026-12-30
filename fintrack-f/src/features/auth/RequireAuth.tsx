import { Navigate, Outlet } from 'react-router';
import { useAuth } from './useAuth';

export function RequireAuth() {
  const auth = useAuth();

  if (auth.status === 'loading') {
    return <p style={{ textAlign: 'center' }}>Cargando…</p>;
  }

  if (auth.status === 'signedOut') {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
