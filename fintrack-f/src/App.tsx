import { Navigate, Route, Routes } from 'react-router';
import { AppLayout } from './app/AppLayout';
import { Providers } from './app/providers';
import AccountsPage from './app/routes/AccountsPage';
import ForgotPasswordPage from './app/routes/ForgotPasswordPage';
import LoginPage from './app/routes/LoginPage';
import NotFoundPage from './app/routes/NotFoundPage';
import RegisterPage from './app/routes/RegisterPage';
import ResetPasswordPage from './app/routes/ResetPasswordPage';
import { RequireAuth } from './features/auth';

export default function App() {
  return (
    <Providers>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        <Route element={<RequireAuth />}>
          <Route element={<AppLayout />}>
            <Route path="/accounts" element={<AccountsPage />} />
          </Route>
        </Route>

        <Route path="/" element={<Navigate to="/accounts" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Providers>
  );
}
