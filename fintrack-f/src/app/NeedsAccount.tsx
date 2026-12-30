import { Link } from 'react-router';

// Aviso cuando algo exige tener al menos una cuenta activa
export function NeedsAccount() {
  return (
    <p className="mb-5 rounded-panel border border-line bg-white p-4 text-sm">
      Para registrar movimientos necesitas una cuenta.{' '}
      <Link to="/accounts" className="font-bold text-brand hover:underline">
        Crea la primera
      </Link>
    </p>
  );
}
