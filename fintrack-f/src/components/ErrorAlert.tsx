import { errorMessage } from '../lib/errors';

// No dibuja nada si no hay error
export function ErrorAlert({ error }: { error: unknown }) {
  if (!error) return null;

  return (
    <p role="alert" className="rounded-lg bg-danger-soft p-3 text-sm font-semibold text-danger">
      {errorMessage(error)}
    </p>
  );
}
