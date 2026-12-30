import { Button } from '../../components/Button';
import { Dialog } from '../../components/Dialog';
import { ErrorAlert } from '../../components/ErrorAlert';
import { useDeactivateAccount } from './accountsApi';
import type { Account } from './types';

interface DeactivateAccountDialogProps {
  account: Account;
  onClose: () => void;
}

export function DeactivateAccountDialog({ account, onClose }: DeactivateAccountDialogProps) {
  const deactivate = useDeactivateAccount();

  return (
    <Dialog title={`Desactivar ${account.name}`} onClose={onClose}>
      <p className="text-sm leading-relaxed text-muted">
        Dejará de aparecer en tus cuentas y no podrás registrar movimientos en ella. Los que ya tiene se conservan. Por
        ahora no se puede reactivar.
      </p>

      <div className="mt-4">
        <ErrorAlert error={deactivate.error} />
      </div>

      <div className="mt-5 flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>
          Cancelar
        </Button>
        <Button disabled={deactivate.isPending} onClick={() => deactivate.mutate(account.id, { onSuccess: onClose })}>
          {deactivate.isPending ? 'Desactivando…' : 'Desactivar'}
        </Button>
      </div>
    </Dialog>
  );
}
