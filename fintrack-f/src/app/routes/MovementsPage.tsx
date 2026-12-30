import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { MonthNav } from '../../components/MonthNav';
import { QueryStatus } from '../../components/QueryStatus';
import { SelectField } from '../../components/SelectField';
import { TextField } from '../../components/TextField';
import { useAccounts } from '../../features/accounts';
import { useCategories } from '../../features/categories';
import { MovementList, NewMovementDialog, useMovements } from '../../features/movements';
import { currentMonth } from '../../lib/dates';
import { NeedsAccount } from '../NeedsAccount';
import { PageHeader } from '../PageHeader';

const PAGE_SIZE = 50;

export default function MovementsPage() {
  const movements = useMovements();
  const accounts = useAccounts();
  const categories = useCategories();
  const [params] = useSearchParams(); // "?account=..." viene del botón de cada cuenta

  const [search, setSearch] = useState('');
  const [type, setType] = useState('');
  const [idAccount, setIdAccount] = useState(params.get('account') ?? '');
  const [month, setMonth] = useState<string | null>(null); // null = todo el historial
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [creating, setCreating] = useState(false);

  const words = search.trim().toLowerCase();
  const filtered = (movements.data ?? []).filter(
    (m) =>
      (!type || m.type === type) &&
      (!idAccount || m.idAccount === idAccount) &&
      (!month || m.occurredOn.startsWith(month)) &&
      (m.note ?? '').toLowerCase().includes(words),
  );

  const hasAccounts = !!accounts.data?.length;

  return (
    <>
      <PageHeader
        title="Movimientos"
        description="Consulta y registra tus ingresos y gastos."
        action={
          <Button disabled={!hasAccounts} onClick={() => setCreating(true)}>
            <Icon name="plus" size={18} />
            Nuevo movimiento
          </Button>
        }
      />

      {accounts.data?.length === 0 && <NeedsAccount />}
      <QueryStatus query={movements} loading="Cargando tus movimientos…" />

      {movements.data && (
        <section className="rounded-panel border border-line bg-white shadow-[0_2px_4px_#203b2810]">
          <div className="grid gap-3 p-4 sm:grid-cols-2 sm:p-5 xl:grid-cols-4">
            <TextField
              label="Buscar en las notas"
              icon="search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <SelectField label="Tipo" value={type} onChange={(e) => setType(e.target.value)}>
              <option value="">Ingresos y gastos</option>
              <option value="INCOME">Solo ingresos</option>
              <option value="EXPENSE">Solo gastos</option>
            </SelectField>
            <SelectField label="Cuenta" value={idAccount} onChange={(e) => setIdAccount(e.target.value)}>
              <option value="">Todas las cuentas</option>
              {accounts.data?.map((account) => (
                <option key={account.id} value={account.id}>
                  {account.name}
                </option>
              ))}
            </SelectField>
            <SelectField
              label="Periodo"
              value={month ? 'month' : ''}
              onChange={(e) => setMonth(e.target.value ? currentMonth() : null)}
            >
              <option value="">Todo el historial</option>
              <option value="month">Por mes</option>
            </SelectField>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 pb-4 sm:px-5">
            <p role="status" className="text-sm text-muted">
              {filtered.length} {filtered.length === 1 ? 'movimiento' : 'movimientos'}
            </p>
            {month && <MonthNav month={month} onChange={setMonth} />}
          </div>

          {filtered.length === 0 ? (
            <p className="p-10 text-center text-sm text-muted">
              {movements.data.length === 0 ? 'Aún no has registrado movimientos.' : 'Ningún movimiento coincide.'}
            </p>
          ) : (
            <MovementList
              movements={filtered.slice(0, limit)}
              accounts={accounts.data ?? []}
              categories={categories.data ?? []}
            />
          )}

          {filtered.length > limit && (
            <div className="border-t border-line p-4 text-center">
              <Button variant="secondary" onClick={() => setLimit(limit + PAGE_SIZE)}>
                Ver más
              </Button>
            </div>
          )}
        </section>
      )}

      {creating && accounts.data && (
        <NewMovementDialog
          accounts={accounts.data}
          categories={categories.data ?? []}
          defaultAccount={idAccount}
          onClose={() => setCreating(false)}
        />
      )}
    </>
  );
}
