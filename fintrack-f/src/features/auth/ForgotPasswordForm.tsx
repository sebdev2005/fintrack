import { useState, type FormEvent } from 'react';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';
import { focusField, validateEmail } from '../../lib/validation';
import { requestPasswordReset } from './authApi';

export function ForgotPasswordForm() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const badEmail = validateEmail(email);
    setError(badEmail);

    if (badEmail) {
      focusField(e.currentTarget, 'email');
      return;
    }

    setSubmitting(true);

    try {
      await requestPasswordReset(email.trim());
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocurrió un error inesperado');
    } finally {
      setSubmitting(false);
    }
  }

  if (sent) {
    // No decimos si el correo existe, para no revelar quién tiene cuenta
    return (
      <p role="status" className="rounded-lg bg-brand-soft p-3 text-sm font-semibold text-brand">
        Si ese correo tiene una cuenta, te llegará un enlace para cambiar tu contraseña.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4">
      <TextField
        label="Correo electrónico"
        icon="mail"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="tu@correo.com"
        value={email}
        error={error}
        onChange={(e) => {
          setEmail(e.target.value);
          setError(undefined);
        }}
      />
      <Button type="submit" disabled={submitting} className="min-h-12">
        {submitting ? 'Enviando…' : 'Enviar enlace'}
      </Button>
    </form>
  );
}
