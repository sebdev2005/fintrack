import { Link } from 'react-router';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { formatMoney } from '../../lib/money';
import { useBalance } from './accountsApi';
import { ACCOUNT_TYPES, type Account } from './types';

interface AccountCardProps {
  account: Account;
  onDeactivate: () => void;
}

export function AccountCard({ account, onDeactivate }: AccountCardProps) {
  const balance = useBalance(account.id);
  const color = account.color ?? '#286545';

  return (
    <article className="flex flex-col rounded-panel border border-line bg-white p-5 shadow-[0_2px_4px_#203b2810]">
      <div className="flex items-center gap-3">
        <span
          className="grid size-10 shrink-0 place-items-center rounded-[10px]"
          style={{ color, backgroundColor: `color-mix(in srgb, ${color} 10%, white)` }}
        >
          <Icon name={account.type === 'CASH' ? 'wallet' : 'bank'} size={19} />
        </span>
        <div className="min-w-0">
          <h2 className="text-lg font-bold break-words">{account.name}</h2>
          <p className="text-sm text-muted">
            {ACCOUNT_TYPES[account.type]}
            {account.bank && account.bank !== account.name && ` · ${account.bank}`}
          </p>
        </div>
      </div>

      <p className="mt-5 text-sm text-muted">Saldo actual</p>
      <p className="mb-5 text-2xl font-bold tracking-tight break-words">
        {balance.data && formatMoney(balance.data.balance)}
        {balance.isPending && <span className="text-muted">…</span>}
        {balance.isError && <span className="text-sm text-danger">No se pudo cargar</span>}
      </p>

      <div className="mt-auto flex flex-wrap gap-2">
        <Link
          to={`/movements?account=${account.id}`}
          className="inline-flex min-h-11 items-center rounded-control border border-line px-4 text-sm font-semibold hover:bg-brand-soft"
        >
          Movimientos
        </Link>
        <Button variant="secondary" onClick={onDeactivate}>
          Desactivar
        </Button>
      </div>
    </article>
  );
}
