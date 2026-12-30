import { useState, type FormEvent } from 'react';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { TextField } from '../../components/TextField';
import { focusField, validateEmail } from '../../lib/validation';
import { signIn } from './authApi';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [emailError, setEmailError] = useState<string>();
  const [passwordError, setPasswordError] = useState<string>();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const badEmail = validateEmail(email);
    const badPassword = password ? undefined : 'Escribe tu contraseña';
    setEmailError(badEmail);
    setPasswordError(badPassword);

    if (badEmail || badPassword) {
      focusField(e.currentTarget, badEmail ? 'email' : 'password');
      return;
    }

    setSubmitting(true);

    try {
      await signIn(email.trim(), password);
      // No hay que navegar: al cambiar la sesión, LoginPage redirige sola
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocurrió un error inesperado');
    } finally {
      setSubmitting(false);
    }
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
        error={emailError}
        onChange={(e) => {
          setEmail(e.target.value);
          setEmailError(undefined);
        }}
      />

      <TextField
        label="Contraseña"
        icon="lock"
        name="password"
        type={visible ? 'text' : 'password'}
        autoComplete="current-password"
        value={password}
        error={passwordError}
        onChange={(e) => {
          setPassword(e.target.value);
          setPasswordError(undefined);
        }}
        action={
          <button
            type="button"
            aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
            onClick={() => setVisible(!visible)}
            className="grid size-11 place-items-center rounded-lg text-muted hover:bg-brand-soft"
          >
            <Icon name={visible ? 'eyeOff' : 'eye'} size={18} />
          </button>
        }
      />

      {error && (
        <p role="alert" className="rounded-lg bg-danger-soft p-3 text-sm font-semibold text-danger">
          {error}
        </p>
      )}

      <Button type="submit" disabled={submitting} className="min-h-12">
        {submitting ? 'Entrando…' : 'Iniciar sesión'}
        <Icon name="right" size={17} />
      </Button>
    </form>
  );
}
