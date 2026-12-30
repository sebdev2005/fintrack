import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Icon } from './Icon';

interface DialogProps {
  title: string;
  onClose: () => void;
  children: ReactNode;
}

// Ventana sobre la página. Se muestra mientras el componente exista
export function Dialog({ title, onClose, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = ref.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault(); // tecla Escape
        onClose();
      }}
      className="m-auto max-h-[90dvh] w-[min(94vw,480px)] overflow-auto rounded-2xl bg-white p-5 text-ink shadow-2xl backdrop:bg-brand-deep/55 sm:p-6"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 id={titleId} className="text-xl font-bold tracking-tight">
          {title}
        </h2>
        <button
          type="button"
          aria-label="Cerrar"
          onClick={onClose}
          className="grid size-11 shrink-0 place-items-center rounded-lg hover:bg-brand-soft"
        >
          <Icon name="close" />
        </button>
      </div>
      {children}
    </dialog>
  );
}
