import { Navigate, Route, Routes } from 'react-router';
import { Providers } from './app/providers';
import AccountsPage from './app/routes/AccountsPage';
import LoginPage from './app/routes/LoginPage';
import NotFoundPage from './app/routes/NotFoundPage';
import { RequireAuth } from './features/auth';
import ForgotPasswordPage from './app/routes/ForgotPasswordPage';
import ResetPasswordPage from './app/routes/ResetPasswordPage';

export default function App() {
  return (
    <Providers>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        <Route element={<RequireAuth />}>
          <Route path="/accounts" element={<AccountsPage />} />
        </Route>

        <Route path="/" element={<Navigate to="/accounts" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Providers>
  );
}
