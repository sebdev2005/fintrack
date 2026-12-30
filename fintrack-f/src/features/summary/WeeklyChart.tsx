import { useState } from 'react';
import { daysInMonth } from '../../lib/dates';
import { formatMoney } from '../../lib/money';

interface WeeklyChartProps {
  month: string;
  movements: { type: 'INCOME' | 'EXPENSE'; amount: number; occurredOn: string; idSavingGoal: string | null }[];
}

const compact = new Intl.NumberFormat('es-CO', { notation: 'compact', maximumFractionDigits: 1 });

export function WeeklyChart({ month, movements }: WeeklyChartProps) {
  const [selected, setSelected] = useState<number | null>(null);

  // Igual que el resumen del backend: solo este mes y sin los aportes a metas
  const rows = movements.filter((m) => m.occurredOn.startsWith(month) && !m.idSavingGoal);
  const weeks = [
    [1, 7],
    [8, 14],
    [15, 21],
    [22, daysInMonth(month)],
  ].map(([from, to]) => {
    const sum = (type: 'INCOME' | 'EXPENSE') =>
      rows
        .filter((m) => m.type === type && Number(m.occurredOn.slice(8)) >= from && Number(m.occurredOn.slice(8)) <= to)
        .reduce((total, m) => total + m.amount, 0);
    return { label: `${from}–${to}`, income: sum('INCOME'), expense: sum('EXPENSE') };
  });

  const top = niceTop(Math.max(...weeks.flatMap((w) => [w.income, w.expense])));
  const shown = selected === null ? null : weeks[selected];

  return (
    <section className="rounded-panel border border-line bg-white p-5 shadow-[0_2px_4px_#203b2810]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold tracking-[-.035em]">Flujo de dinero</h2>
          <p className="mt-0.5 text-sm text-muted">Ingresos y gastos por semana</p>
        </div>
        <div className="flex gap-4 pt-1 text-sm text-muted">
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-[3px] bg-income" /> Ingresos
          </span>
          <span className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-[3px] bg-expense" /> Gastos
          </span>
        </div>
      </div>

      {rows.length === 0 ? (
        <p className="py-20 text-center text-sm text-muted">No hay movimientos en este mes.</p>
      ) : (
        <>
          <div className="mt-6 flex gap-3">
            <div className="flex h-44 flex-col justify-between text-right text-xs text-muted">
              {[top, top / 2, 0].map((value) => (
                <span key={value} className="h-0 -translate-y-2">
                  {compact.format(value)}
                </span>
              ))}
            </div>
            <div className="relative grid flex-1 grid-cols-4">
              {[0, 50, 100].map((line) => (
                <div
                  key={line}
                  className="absolute inset-x-0 border-t border-line"
                  style={{ top: `${line * 1.76}px` }}
                />
              ))}
              {weeks.map((week, i) => (
                <button
                  key={week.label}
                  type="button"
                  aria-label={`Días ${week.label}: ingresos ${formatMoney(week.income)}, gastos ${formatMoney(week.expense)}`}
                  onMouseEnter={() => setSelected(i)}
                  onMouseLeave={() => setSelected(null)}
                  onFocus={() => setSelected(i)}
                  onBlur={() => setSelected(null)}
                  onClick={() => setSelected(i)}
                  className={`relative rounded-lg ${selected === i ? 'bg-brand-soft/60' : ''}`}
                >
                  <span className="flex h-44 items-end justify-center gap-0.5">
                    <span
                      className="w-6 rounded-t-[4px] bg-income"
                      style={{ height: `${(week.income / top) * 100}%` }}
                    />
                    <span
                      className="w-6 rounded-t-[4px] bg-expense"
                      style={{ height: `${(week.expense / top) * 100}%` }}
                    />
                  </span>
                  <span className="mt-2 block text-xs text-muted">{week.label}</span>
                </button>
              ))}
            </div>
          </div>

          <p className="mt-4 min-h-10 text-sm text-muted" aria-hidden="true">
            {shown
              ? `Días ${shown.label}: ingresos ${formatMoney(shown.income)} · gastos ${formatMoney(shown.expense)}`
              : 'Toca una semana para ver los montos.'}
          </p>
        </>
      )}
    </section>
  );
}

// Sube al siguiente número redondo (1, 2, 4, 5 u 8 seguido de ceros) para el tope de la gráfica
function niceTop(value: number): number {
  if (value <= 0) return 1;
  const unit = 10 ** Math.floor(Math.log10(value));
  return ([1, 2, 4, 5, 8].find((n) => n * unit >= value) ?? 10) * unit;
}
