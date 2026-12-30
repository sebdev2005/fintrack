import { addMonths, formatMonth } from '../lib/dates';
import { Icon } from './Icon';

interface MonthNavProps {
  month: string; // "2026-12"
  onChange: (month: string) => void;
}

export function MonthNav({ month, onChange }: MonthNavProps) {
  const button = 'grid size-11 place-items-center rounded-lg hover:bg-brand-soft';

  return (
    <div className="inline-flex items-center rounded-control border border-line bg-white">
      <button type="button" aria-label="Mes anterior" className={button} onClick={() => onChange(addMonths(month, -1))}>
        <Icon name="chevron" size={16} className="rotate-90" />
      </button>
      <span aria-live="polite" className="min-w-36 text-center text-sm font-semibold first-letter:uppercase">
        {formatMonth(month)}
      </span>
      <button type="button" aria-label="Mes siguiente" className={button} onClick={() => onChange(addMonths(month, 1))}>
        <Icon name="chevron" size={16} className="-rotate-90" />
      </button>
    </div>
  );
}
