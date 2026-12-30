import { useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { Button } from '../../components/Button';
import { signInWithGoogle } from './authApi';

// Si Google o Supabase rechazan el acceso, el motivo vuelve escrito en la dirección
function returnedWithError(): boolean {
  const { search, hash } = window.location;
  return new URLSearchParams(search).has('error') || new URLSearchParams(hash.slice(1)).has('error');
}

export function GoogleButton() {
  const [error, setError] = useState<string | null>(() =>
    returnedWithError() ? 'No se completó el acceso con Google. Inténtalo de nuevo' : null,
  );
  const [redirecting, setRedirecting] = useState(false);

  async function handleClick() {
    setError(null);
    setRedirecting(true);

    try {
      await signInWithGoogle();
      // Si sale bien, el navegador ya está saliendo hacia Google
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ocurrió un error inesperado');
      setRedirecting(false);
    }
  }

  return (
    <div className="grid gap-3">
      <Button variant="secondary" className="min-h-12" disabled={redirecting} onClick={handleClick}>
        <FcGoogle size={20} aria-hidden="true" />
        {redirecting ? 'Abriendo Google…' : 'Continuar con Google'}
      </Button>

      {error && (
        <p role="alert" className="rounded-lg bg-danger-soft p-3 text-sm font-semibold text-danger">
          {error}
        </p>
      )}
    </div>
  );
}
