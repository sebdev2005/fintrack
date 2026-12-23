import { Providers } from './app/providers';
import SmokeTest from './app/SmokeTest';
import { useAuth } from './features/auth';

function SessionBanner() {
  const auth = useAuth();

  let text: string;
  if (auth.status === 'loading') {
    text = 'Estado: cargando…';
  } else if (auth.status === 'signedOut') {
    text = 'Estado: sin sesión';
  } else {
    text = `Estado: con sesión (${auth.session.user.email})`;
  }

  return <p style={{ textAlign: 'center', fontFamily: 'sans-serif' }}>{text}</p>;
}

export default function App() {
  return (
    <Providers>
      <SessionBanner />
      <SmokeTest />
    </Providers>
  );
}