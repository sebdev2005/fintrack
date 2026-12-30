import { useState, type FormEvent } from 'react';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { TextField } from '../../components/TextField';
import { focusField, validateEmail, validateNewPassword } from '../../lib/validation';
import { signUp } from './authApi';

// Un mensaje por campo. El "?" significa que puede no haber error
interface FieldErrors {
  name?: string;
  email?: string;
  password?: string;
}

export function RegisterForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [error, setError] = useState<string>();
  const [submitting, setSubmitting] = useState(false);
  const [confirmEmail, setConfirmEmail] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(undefined);

    const found: FieldErrors = {
      name: name.trim() ? undefined : 'Escribe tu nombre',
      email: validateEmail(email),
      password: validateNewPassword(password),
    };
    setErrors(found);

    if (found.name || found.email || found.password) {
      focusField(e.currentTarget, found.name ? 'name' : found.email ? 'email' : 'password');
      return;
    }

    setSubmitting(true);

    try {
      // Si no hay que confirmar el correo, la sesión cambia y RegisterPage redirige sola
      setConfirmEmail(await signUp(name.trim(), email.trim(), password));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocurrió un error inesperado');
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmEmail) {
    return (
      <p role="status" className="rounded-lg bg-brand-soft p-3 text-sm font-semibold text-brand">
        Revisa tu correo: te enviamos un enlace para activar tu cuenta. Si ya tenías una, inicia sesión.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-4">
      <TextField
        label="Nombre"
        icon="user"
        name="name"
        autoComplete="name"
        value={name}
        error={errors.name}
        onChange={(e) => {
          setName(e.target.value);
          setErrors({ ...errors, name: undefined });
        }}
      />

      <TextField
        label="Correo electrónico"
        icon="mail"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="tu@correo.com"
        value={email}
        error={errors.email}
        onChange={(e) => {
          setEmail(e.target.value);
          setErrors({ ...errors, email: undefined });
        }}
      />

      <TextField
        label="Contraseña"
        icon="lock"
        name="password"
        type={visible ? 'text' : 'password'}
        autoComplete="new-password"
        placeholder="Mínimo 8 caracteres"
        value={password}
        error={errors.password}
        onChange={(e) => {
          setPassword(e.target.value);
          setErrors({ ...errors, password: undefined });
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
        {submitting ? 'Creando cuenta…' : 'Crear cuenta'}
        <Icon name="right" size={17} />
      </Button>
    </form>
  );
}
