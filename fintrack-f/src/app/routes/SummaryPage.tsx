import { useState } from 'react';
import { Link } from 'react-router';
import { Icon } from '../../components/Icon';
import { MonthNav } from '../../components/MonthNav';
import { QueryStatus } from '../../components/QueryStatus';
import { useAccounts, useTotalBalance } from '../../features/accounts';
import { useCategories } from '../../features/categories';
import { MovementList, useMovements } from '../../features/movements';
import { CategoryBreakdown, StatCard, useSummary, WeeklyChart } from '../../features/summary';
import { addMonths, currentMonth } from '../../lib/dates';
import { formatMoney } from '../../lib/money';
import { NeedsAccount } from '../NeedsAccount';
import { PageHeader } from '../PageHeader';

export default function SummaryPage() {
  const [month, setMonth] = useState(currentMonth());
  const summary = useSummary(month);
  const previous = useSummary(addMonths(month, -1));
  const accounts = useAccounts();
  const totalBalance = useTotalBalance(accounts.data);
  const categories = useCategories();
  const movements = useMovements();

  const recent = (movements.data ?? []).filter((m) => m.occurredOn.startsWith(month)).slice(0, 5);

  return (
    <>
      <PageHeader
        title="Resumen"
        description="Así se ven tus finanzas."
        action={<MonthNav month={month} onChange={setMonth} />}
      />

      {accounts.data?.length === 0 && <NeedsAccount />}
      <QueryStatus query={summary} loading="Cargando tu resumen… La primera vez puede tardar unos segundos." />

      {summary.data && (
        <div className="grid gap-5">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <article className="flex flex-col justify-between gap-3 rounded-panel bg-brand-deep p-5 text-white">
              <p className="flex min-h-10 items-center gap-2.5 text-sm font-semibold">
                <Icon name="wallet" size={19} /> Saldo total hoy
              </p>
              <p className="text-[clamp(1.5rem,2.25vw,2rem)] leading-tight font-bold tracking-[-.045em] break-words">
                {totalBalance === undefined ? '…' : formatMoney(totalBalance)}
              </p>
              <p className="text-sm text-[#dcece0]">Suma de tus cuentas activas</p>
            </article>
            <StatCard
              icon="down"
              label="Ingresos del mes"
              amount={summary.data.income}
              previous={previous.data?.income}
            />
            <StatCard
              icon="up"
              label="Gastos del mes"
              amount={summary.data.expenses}
              previous={previous.data?.expenses}
            />
            <article className="flex flex-col justify-between gap-3 rounded-panel border border-line bg-white p-5 shadow-[0_2px_4px_#203b2810]">
              <p className="flex min-h-10 items-center text-sm font-semibold text-muted">Balance del mes</p>
              <p className="text-[clamp(1.5rem,2.25vw,2rem)] leading-tight font-bold tracking-[-.045em] break-words">
                {formatMoney(summary.data.balance)}
              </p>
              <p className="text-sm text-muted">Los aportes a metas no cuentan como gasto</p>
            </article>
          </div>

          <div className="grid items-start gap-5 lg:grid-cols-[1.4fr_1fr]">
            {movements.data ? (
              <WeeklyChart month={month} movements={movements.data} />
            ) : (
              <QueryStatus query={movements} loading="Cargando la gráfica…" />
            )}
            <CategoryBreakdown summary={summary.data} categories={categories.data ?? []} />
          </div>

          {movements.data && (
            <section className="rounded-panel border border-line bg-white shadow-[0_2px_4px_#203b2810]">
              <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
                <h2 className="text-lg font-bold tracking-[-.035em]">Movimientos recientes</h2>
                <Link
                  to="/movements"
                  className="flex min-h-11 items-center text-sm font-bold text-brand hover:underline"
                >
                  Ver todos
                </Link>
              </div>
              {recent.length === 0 ? (
                <p className="p-10 text-center text-sm text-muted">No hay movimientos en este mes.</p>
              ) : (
                <MovementList movements={recent} accounts={accounts.data ?? []} categories={categories.data ?? []} />
              )}
            </section>
          )}
        </div>
      )}
    </>
  );
}
