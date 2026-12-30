import { Icon, type IconName } from '../../components/Icon';
import { formatMoney } from '../../lib/money';

interface StatCardProps {
  icon: IconName;
  label: string;
  amount: number;
  previous: number | undefined; // el mismo dato del mes anterior
}

export function StatCard({ icon, label, amount, previous }: StatCardProps) {
  // Sin datos del mes anterior no hay contra qué comparar
  const change = previous ? Math.round((amount / previous - 1) * 100) : null;

  return (
    <article className="flex flex-col justify-between gap-3 rounded-panel border border-line bg-white p-5 shadow-[0_2px_4px_#203b2810]">
      <p className="flex items-center gap-2.5 text-sm font-semibold text-muted">
        <span className="grid size-10 place-items-center rounded-[10px] bg-brand-soft text-brand">
          <Icon name={icon} size={19} />
        </span>
        {label}
      </p>
      <p className="text-[clamp(1.5rem,2.25vw,2rem)] leading-tight font-bold tracking-[-.045em] break-words">
        {formatMoney(amount)}
      </p>
      <p className="text-sm text-muted">
        {change === null
          ? 'Sin comparación con el mes anterior'
          : `${change > 0 ? '+' : ''}${change}% vs. mes anterior`}
      </p>
    </article>
  );
}
