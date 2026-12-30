import { formatMoney } from '../../lib/money';
import type { Summary } from './summaryApi';

interface CategoryBreakdownProps {
  summary: Summary;
  categories: { id: string; name: string }[];
}

export function CategoryBreakdown({ summary, categories }: CategoryBreakdownProps) {
  const rows = summary.expensesByCategory; // el backend ya las manda de mayor a menor
  const largest = rows[0]?.total ?? 0;

  const nameOf = (id: string | null) =>
    id === null ? 'Sin categoría' : (categories.find((c) => c.id === id)?.name ?? 'Categoría desactivada');

  return (
    <section className="rounded-panel border border-line bg-white p-5 shadow-[0_2px_4px_#203b2810]">
      <h2 className="text-lg font-bold tracking-[-.035em]">Gastos por categoría</h2>
      <p className="mt-0.5 text-sm text-muted">De mayor a menor</p>

      {rows.length === 0 ? (
        <p className="py-10 text-center text-sm text-muted">No hay gastos en este mes.</p>
      ) : (
        <ul className="mt-5 grid gap-4">
          {rows.map((row) => (
            <li key={row.idCategory ?? 'none'}>
              <div className="flex justify-between gap-3 text-sm">
                <span className="min-w-0 font-semibold break-words">{nameOf(row.idCategory)}</span>
                <span className="shrink-0 text-muted">
                  {formatMoney(row.total)} · {Math.round((row.total / summary.expenses) * 100)}%
                </span>
              </div>
              <div
                className="mt-1.5 h-2.5 rounded-r-[4px] bg-brand"
                style={{ width: `max(3px, ${(row.total / largest) * 100}%)` }}
              />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
