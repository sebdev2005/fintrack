import { useState } from 'react';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { QueryStatus } from '../../components/QueryStatus';
import {
  AccountCard,
  DeactivateAccountDialog,
  NewAccountDialog,
  useAccounts,
  type Account,
} from '../../features/accounts';
import { PageHeader } from '../PageHeader';

export default function AccountsPage() {
  const accounts = useAccounts();
  const [creating, setCreating] = useState(false);
  const [toDeactivate, setToDeactivate] = useState<Account | null>(null);

  return (
    <>
      <PageHeader
        title="Cuentas"
        description="Consulta los saldos y organiza tus cuentas en un solo lugar."
        action={
          <Button onClick={() => setCreating(true)}>
            <Icon name="plus" size={18} />
            Nueva cuenta
          </Button>
        }
      />

      <QueryStatus query={accounts} loading="Cargando tus cuentas… La primera vez puede tardar unos segundos." />

      {accounts.data?.length === 0 && (
        <div className="rounded-panel border border-dashed border-line bg-white p-10 text-center">
          <h2 className="text-lg font-bold">Aún no tienes cuentas</h2>
          <p className="mt-1 text-sm text-muted">Crea la primera: tu banco, tu efectivo o una tarjeta.</p>
        </div>
      )}

      {accounts.data && (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {accounts.data.map((account) => (
            <AccountCard key={account.id} account={account} onDeactivate={() => setToDeactivate(account)} />
          ))}
        </div>
      )}

      {creating && <NewAccountDialog onClose={() => setCreating(false)} />}
      {toDeactivate && <DeactivateAccountDialog account={toDeactivate} onClose={() => setToDeactivate(null)} />}
    </>
  );
}
