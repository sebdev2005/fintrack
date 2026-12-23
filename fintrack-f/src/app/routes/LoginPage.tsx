import { Navigate } from 'react-router';
import { useAuth } from '../../features/auth';
import SmokeTest from '../SmokeTest';

export default function LoginPage() {
  const auth = useAuth();

  if (auth.status === 'signedIn') {
    return <Navigate to="/accounts" replace />;
  }

  return (
    <main>
      <h1 style={{ textAlign: 'center' }}>Iniciar sesión</h1>
      <SmokeTest />
    </main>
  );
}