import { Navigate, Route, Routes } from 'react-router';
import { AppLayout } from './app/AppLayout';
import { Providers } from './app/providers';
import AccountsPage from './app/routes/AccountsPage';
import CategoriesPage from './app/routes/CategoriesPage';
import ForgotPasswordPage from './app/routes/ForgotPasswordPage';
import LoginPage from './app/routes/LoginPage';
import MovementsPage from './app/routes/MovementsPage';
import NotFoundPage from './app/routes/NotFoundPage';
import RegisterPage from './app/routes/RegisterPage';
import ResetPasswordPage from './app/routes/ResetPasswordPage';
import SavingGoalsPage from './app/routes/SavingGoalsPage';
import SummaryPage from './app/routes/SummaryPage';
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
            <Route path="/summary" element={<SummaryPage />} />
            <Route path="/movements" element={<MovementsPage />} />
            <Route path="/accounts" element={<AccountsPage />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/saving-goals" element={<SavingGoalsPage />} />
          </Route>
        </Route>

        <Route path="/" element={<Navigate to="/summary" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Providers>
  );
}
