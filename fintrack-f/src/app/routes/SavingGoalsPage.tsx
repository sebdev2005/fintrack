import { useState } from 'react';
import { Button } from '../../components/Button';
import { Icon } from '../../components/Icon';
import { QueryStatus } from '../../components/QueryStatus';
import { useAccounts } from '../../features/accounts';
import { ContributionDialog } from '../../features/movements';
import {
  DeactivateSavingGoalDialog,
  NewSavingGoalDialog,
  SavingGoalCard,
  useSavingGoals,
  type SavingGoal,
} from '../../features/saving-goals';
import { NeedsAccount } from '../NeedsAccount';
import { PageHeader } from '../PageHeader';

// Qué ventana está abierta y, si aplica, sobre qué meta
type OpenDialog = { kind: 'new' } | { kind: 'contribute' | 'deactivate'; goal: SavingGoal };

export default function SavingGoalsPage() {
  const goals = useSavingGoals();
  const accounts = useAccounts();
  const [dialog, setDialog] = useState<OpenDialog | null>(null);
  const close = () => setDialog(null);

  return (
    <>
      <PageHeader
        title="Metas de ahorro"
        description="Define objetivos y lleva el control de tus aportes."
        action={
          <Button onClick={() => setDialog({ kind: 'new' })}>
            <Icon name="plus" size={18} />
            Nueva meta
          </Button>
        }
      />

      <QueryStatus query={goals} loading="Cargando tus metas…" />

      {goals.data?.length === 0 && (
        <div className="rounded-panel border border-dashed border-line bg-white p-10 text-center">
          <h2 className="text-lg font-bold">Aún no tienes metas</h2>
          <p className="mt-1 text-sm text-muted">Un viaje, un fondo de emergencia… empieza por una.</p>
        </div>
      )}

      {!!goals.data?.length && (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {goals.data.map((goal) => (
            <SavingGoalCard
              key={goal.id}
              goal={goal}
              onContribute={() => setDialog({ kind: 'contribute', goal })}
              onDeactivate={() => setDialog({ kind: 'deactivate', goal })}
            />
          ))}
        </div>
      )}

      {dialog?.kind === 'new' && <NewSavingGoalDialog onClose={close} />}
      {dialog?.kind === 'deactivate' && <DeactivateSavingGoalDialog goal={dialog.goal} onClose={close} />}
      {dialog?.kind === 'contribute' && !!accounts.data?.length && (
        <ContributionDialog goal={dialog.goal} accounts={accounts.data} onClose={close} />
      )}
      {dialog?.kind === 'contribute' && accounts.data?.length === 0 && (
        <div className="mt-5">
          <NeedsAccount />
        </div>
      )}
    </>
  );
}
