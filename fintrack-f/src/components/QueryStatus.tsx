import { errorMessage } from '../lib/errors';
import { Button } from './Button';

interface QueryStatusProps {
  query: { isPending: boolean; isError: boolean; error: unknown; refetch: () => unknown };
  loading: string;
}

// Muestra "cargando" o el error de una consulta. Si salió bien, no dibuja nada
export function QueryStatus({ query, loading }: QueryStatusProps) {
  if (query.isPending) {
    return (
      <p role="status" className="text-muted">
        {loading}
      </p>
    );
  }

  if (query.isError) {
    return (
      <div role="alert" className="grid justify-items-start gap-3 rounded-panel bg-danger-soft p-5 text-danger">
        <p className="text-sm font-semibold">{errorMessage(query.error)}</p>
        <Button variant="secondary" onClick={() => query.refetch()}>
          Reintentar
        </Button>
      </div>
    );
  }

  return null;
}
