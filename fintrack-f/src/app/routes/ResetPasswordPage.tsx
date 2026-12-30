import { Link, useNavigate } from 'react-router';
import { ResetPasswordForm, useAuth } from '../../features/auth';
import { AccessLayout } from '../AccessLayout';

export default function ResetPasswordPage() {
  const auth = useAuth();
  const navigate = useNavigate();

  // El enlace del correo abre esta página ya con sesión.
  // Si no hay sesión, el enlace venció o ya se usó.
  if (auth.status === 'signedOut') {
    return (
      <AccessLayout
        icon="lock"
        title="El enlace no es válido"
        description="Puede que haya vencido o que ya lo hayas usado."
      >
        <Link to="/forgot-password" className="text-sm font-bold text-brand hover:underline">
          Pedir un enlace nuevo
        </Link>
      </AccessLayout>
    );
  }

  return (
    <AccessLayout icon="lock" title="Contraseña nueva" description="Usa al menos 8 caracteres.">
      {auth.status === 'loading' ? (
        <p className="text-sm text-muted">Cargando…</p>
      ) : (
        <ResetPasswordForm onDone={() => navigate('/summary', { replace: true })} />
      )}
    </AccessLayout>
  );
}
