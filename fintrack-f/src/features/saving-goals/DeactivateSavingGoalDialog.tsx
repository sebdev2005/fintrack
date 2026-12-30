import { Button } from '../../components/Button';
import { Dialog } from '../../components/Dialog';
import { ErrorAlert } from '../../components/ErrorAlert';
import { useDeactivateSavingGoal, type SavingGoal } from './savingGoalsApi';

interface DeactivateSavingGoalDialogProps {
  goal: SavingGoal;
  onClose: () => void;
}

export function DeactivateSavingGoalDialog({ goal, onClose }: DeactivateSavingGoalDialogProps) {
  const deactivate = useDeactivateSavingGoal();

  return (
    <Dialog title={`Desactivar ${goal.purpose}`} onClose={onClose}>
      <p className="text-sm leading-relaxed text-muted">
        Dejará de aparecer en tus metas y no podrás aportarle más. Lo que ya aportaste no vuelve a tus cuentas. Por
        ahora no se puede reactivar.
      </p>

      <div className="mt-4">
        <ErrorAlert error={deactivate.error} />
      </div>

      <div className="mt-5 flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>
          Cancelar
        </Button>
        <Button disabled={deactivate.isPending} onClick={() => deactivate.mutate(goal.id, { onSuccess: onClose })}>
          {deactivate.isPending ? 'Desactivando…' : 'Desactivar'}
        </Button>
      </div>
    </Dialog>
  );
}
