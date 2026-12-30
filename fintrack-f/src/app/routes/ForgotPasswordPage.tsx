import { Link } from 'react-router';
import { ForgotPasswordForm } from '../../features/auth';
import { AccessLayout } from '../AccessLayout';

export default function ForgotPasswordPage() {
  return (
    <AccessLayout
      icon="mail"
      title="Recuperar contraseña"
      description="Escribe tu correo y te enviaremos un enlace para crear una nueva."
    >
      <ForgotPasswordForm />

      <p className="mt-4 text-center">
        <Link to="/login" className="text-sm font-bold text-brand hover:underline">
          Volver a iniciar sesión
        </Link>
      </p>
    </AccessLayout>
  );
}
