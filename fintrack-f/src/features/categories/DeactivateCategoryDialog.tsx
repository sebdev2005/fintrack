import { Button } from '../../components/Button';
import { Dialog } from '../../components/Dialog';
import { ErrorAlert } from '../../components/ErrorAlert';
import { useDeactivateCategory, type Category } from './categoriesApi';

interface DeactivateCategoryDialogProps {
  category: Category;
  onClose: () => void;
}

export function DeactivateCategoryDialog({ category, onClose }: DeactivateCategoryDialogProps) {
  const deactivate = useDeactivateCategory();

  return (
    <Dialog title={`Desactivar ${category.name}`} onClose={onClose}>
      <p className="text-sm leading-relaxed text-muted">
        Ya no podrás elegirla en movimientos nuevos. Los que ya la usan se conservan. Por ahora no se puede reactivar.
      </p>

      <div className="mt-4">
        <ErrorAlert error={deactivate.error} />
      </div>

      <div className="mt-5 flex justify-end gap-2">
        <Button variant="secondary" onClick={onClose}>
          Cancelar
        </Button>
        <Button disabled={deactivate.isPending} onClick={() => deactivate.mutate(category.id, { onSuccess: onClose })}>
          {deactivate.isPending ? 'Desactivando…' : 'Desactivar'}
        </Button>
      </div>
    </Dialog>
  );
}
