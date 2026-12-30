import { Link, Navigate } from 'react-router';
import { GoogleButton, LoginForm, useAuth } from '../../features/auth';
import { AccessLayout } from '../AccessLayout';

export default function LoginPage() {
  const auth = useAuth();

  if (auth.status === 'signedIn') {
    return <Navigate to="/summary" replace />;
  }

  return (
    <AccessLayout
      icon="lock"
      title="Iniciar sesión"
      description="Accede a FinTrack para consultar tus finanzas."
    >
      <GoogleButton />

      <p className="my-5 flex items-center gap-3 text-sm text-muted before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
        o con tu contraseña
      </p>

      <LoginForm />

      <p className="mt-4 text-center">
        <Link to="/forgot-password" className="text-sm font-bold text-brand hover:underline">
          ¿Olvidaste tu contraseña?
        </Link>
      </p>

      <p className="mt-5 border-t border-line pt-5 text-center text-sm text-muted">
        ¿No tienes cuenta?{' '}
        <Link to="/register" className="font-bold text-brand hover:underline">
          Regístrate
        </Link>
      </p>
    </AccessLayout>
  );
}
