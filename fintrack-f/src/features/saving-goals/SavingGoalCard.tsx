import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { formatDate, today } from '../../lib/dates';
import { formatMoney } from '../../lib/money';
import type { SavingGoal } from './savingGoalsApi';

interface SavingGoalCardProps {
  goal: SavingGoal;
  onContribute: () => void;
  onDeactivate: () => void;
}

export function SavingGoalCard({ goal, onContribute, onDeactivate }: SavingGoalCardProps) {
  const percent = Math.floor((goal.currentAmount / goal.targetAmount) * 100);
  const missing = goal.targetAmount - goal.currentAmount;

  return (
    <article className="flex flex-col rounded-panel border border-line bg-white p-5 shadow-[0_2px_4px_#203b2810]">
      <div className="flex items-center gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-brand-soft text-brand">
          <Icon name="target" size={19} />
        </span>
        <div className="min-w-0">
          <h2 className="text-lg font-bold break-words">{goal.purpose}</h2>
          <p className="text-sm text-muted">{deadlineText(goal.deadline)}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-baseline justify-between gap-1">
        <strong className="text-xl">{formatMoney(goal.currentAmount)}</strong>
        <span className="text-sm text-muted">
          de {formatMoney(goal.targetAmount)} · {percent}%
        </span>
      </div>

      <div
        role="progressbar"
        aria-label={`Progreso de ${goal.purpose}`}
        aria-valuenow={Math.min(percent, 100)}
        className="mt-3 h-2.5 overflow-hidden rounded-full bg-brand-soft"
      >
        <div className="h-full rounded-full bg-brand" style={{ width: `${Math.min(percent, 100)}%` }} />
      </div>

      <p className="mt-3 mb-5 text-sm text-muted">
        {missing > 0 ? `Te faltan ${formatMoney(missing)}` : '¡Meta cumplida!'}
        {missing > 0 && !!goal.periodicContribution && ` · Aporte planeado: ${formatMoney(goal.periodicContribution)}`}
      </p>

      <div className="mt-auto flex flex-wrap gap-2">
        <Button onClick={onContribute}>Aportar</Button>
        <Button variant="secondary" onClick={onDeactivate}>
          Desactivar
        </Button>
      </div>
    </article>
  );
}

function deadlineText(deadline: string | null): string {
  if (!deadline) return 'Sin fecha límite';
  // Los textos "2026-12-29" se pueden comparar directamente
  return deadline < today() ? `Venció el ${formatDate(deadline)}` : `Hasta el ${formatDate(deadline)}`;
}
