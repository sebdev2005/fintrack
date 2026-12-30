import { useState, type FormEvent } from 'react';
import { Button } from '../../components/Button';
import { TextField } from '../../components/TextField';
import { focusField, validateNewPassword } from '../../lib/validation';
import { updatePassword } from './authApi';

export function ResetPasswordForm({ onDone }: { onDone: () => void }) {
  const [password, setPassword] = useState('');
  const [repeated, setRepeated] = useState('');
  const [passwordError, setPasswordError] = useState<string>();
  const [error, setError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const badPassword = validateNewPassword(password);
    const badRepeated = !badPassword && password !== repeated ? 'Las contraseñas no coinciden' : undefined;
    setPasswordError(badPassword);
    setError(badRepeated);

    if (badPassword || badRepeated) {
      focusField(e.currentTarget, badPassword ? 'password' : 'repeated');
      return;
    }

    setSubmitting(true);

    try {
      await updatePassword(password);
      onDone();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocurrió un error inesperado');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4">
      <TextField
        label="Contraseña nueva"
        icon="lock"
        name="password"
        type="password"
        autoComplete="new-password"
        value={password}
        error={passwordError}
        onChange={(e) => {
          setPassword(e.target.value);
          setPasswordError(undefined);
        }}
      />
      <TextField
        label="Repite la contraseña"
        icon="lock"
        name="repeated"
        type="password"
        autoComplete="new-password"
        value={repeated}
        error={error}
        onChange={(e) => {
          setRepeated(e.target.value);
          setError(undefined);
        }}
      />
      <Button type="submit" disabled={submitting} className="min-h-12">
        {submitting ? 'Guardando…' : 'Cambiar contraseña'}
      </Button>
    </form>
  );
}
