import { Icon } from '../../components/Icon';
import { formatDate } from '../../lib/dates';
import { formatMoney } from '../../lib/money';
import type { Movement } from './movementsApi';

interface MovementListProps {
  movements: Movement[];
  accounts: { id: string; name: string }[];
  categories: { id: string; name: string }[];
}

export function MovementList({ movements, accounts, categories }: MovementListProps) {
  // La API solo devuelve cuentas y categorías activas: si no está, es que se desactivó
  const accountName = (id: string) => accounts.find((a) => a.id === id)?.name ?? 'Cuenta desactivada';
  const categoryName = (movement: Movement) => {
    if (movement.idSavingGoal) return 'Aporte a meta';
    if (!movement.idCategory) return 'Sin categoría';
    return categories.find((c) => c.id === movement.idCategory)?.name ?? 'Categoría desactivada';
  };

  return (
    <ul className="divide-y divide-line">
      {movements.map((movement) => {
        const income = movement.type === 'INCOME';

        return (
          <li key={movement.id} className="flex items-center gap-3 px-4 py-3 sm:px-5">
            <span
              className={`grid size-10 shrink-0 place-items-center rounded-[10px] ${income ? 'bg-brand-soft text-brand' : 'bg-danger-soft text-danger'}`}
            >
              <Icon name={movement.idSavingGoal ? 'target' : income ? 'down' : 'up'} size={19} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold break-words">{movement.note || (income ? 'Ingreso' : 'Gasto')}</p>
              <p className="text-sm text-muted">
                {categoryName(movement)} · {accountName(movement.idAccount)}
              </p>
            </div>
            <div className="shrink-0 text-right">
              <p className={`font-bold ${income ? 'text-brand' : ''}`}>
                {income ? '+' : '−'} {formatMoney(movement.amount)}
              </p>
              <p className="text-sm text-muted">{formatDate(movement.occurredOn)}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
