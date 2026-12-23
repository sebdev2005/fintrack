import { Link, Navigate, Route, Routes } from 'react-router';
import { Providers } from './app/providers';
import AccountsPage from './app/routes/AccountsPage';
import LoginPage from './app/routes/LoginPage';
import NotFoundPage from './app/routes/NotFoundPage';
import { RequireAuth, useAuth } from './features/auth';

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
      <nav style={{ textAlign: 'center' }}>
        <Link to="/login">Login</Link> | <Link to="/accounts">Cuentas</Link>
      </nav>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route element={<RequireAuth />}>
          <Route path="/accounts" element={<AccountsPage />} />
        </Route>

        <Route path="/" element={<Navigate to="/accounts" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Providers>
  );
}