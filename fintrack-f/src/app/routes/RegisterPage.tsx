import { Link, Navigate } from 'react-router';
import { GoogleButton, RegisterForm, useAuth } from '../../features/auth';
import { AccessLayout } from '../AccessLayout';

export default function RegisterPage() {
  const auth = useAuth();

  if (auth.status === 'signedIn') {
    return <Navigate to="/summary" replace />;
  }

  return (
    <AccessLayout icon="user" title="Crear cuenta" description="Empieza a organizar tus finanzas en FinTrack.">
      <GoogleButton />

      <p className="my-5 flex items-center gap-3 text-sm text-muted before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
        o con tu correo
      </p>

      <RegisterForm />

      <p className="mt-5 border-t border-line pt-5 text-center text-sm text-muted">
        ¿Ya tienes cuenta?{' '}
        <Link to="/login" className="font-bold text-brand hover:underline">
          Inicia sesión
        </Link>
      </p>
    </AccessLayout>
  );
}
