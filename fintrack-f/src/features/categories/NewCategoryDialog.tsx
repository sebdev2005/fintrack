import { useState, type FormEvent } from 'react';
import { Button } from '../../components/Button';
import { Dialog } from '../../components/Dialog';
import { ErrorAlert } from '../../components/ErrorAlert';
import { TextField } from '../../components/TextField';
import { RULES } from '../../lib/rules';
import { focusField } from '../../lib/validation';
import { useCreateCategory } from './categoriesApi';

export function NewCategoryDialog({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState('');
  const [nameError, setNameError] = useState<string>();
  const createCategory = useCreateCategory();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!name.trim()) {
      setNameError('Ponle un nombre a la categoría');
      focusField(e.currentTarget, 'name');
      return;
    }

    createCategory.mutate(name.trim(), { onSuccess: onClose });
  }

  return (
    <Dialog title="Nueva categoría" onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="grid gap-4">
        <TextField
          label="Nombre"
          name="name"
          placeholder="Ej. Gimnasio"
          maxLength={RULES.categoryName.max}
          value={name}
          error={nameError}
          onChange={(e) => {
            setName(e.target.value);
            setNameError(undefined);
          }}
        />

        <ErrorAlert error={createCategory.error} />

        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" disabled={createCategory.isPending}>
            {createCategory.isPending ? 'Guardando…' : 'Guardar'}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
