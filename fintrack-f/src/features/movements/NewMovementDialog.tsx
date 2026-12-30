import { useState, type FormEvent } from 'react';
import { Button } from '../../components/Button';
import { Dialog } from '../../components/Dialog';
import { ErrorAlert } from '../../components/ErrorAlert';
import { SelectField } from '../../components/SelectField';
import { TextField } from '../../components/TextField';
import { today } from '../../lib/dates';
import { parsePositiveMoney } from '../../lib/money';
import { RULES } from '../../lib/rules';
import { focusField } from '../../lib/validation';
import { useCreateMovement, type MovementType } from './movementsApi';

// Solo pide lo que usa, así esta feature no depende de cuentas ni de categorías
interface Option {
  id: string;
  name: string;
}

interface NewMovementDialogProps {
  accounts: Option[];
  categories: Option[];
  defaultAccount?: string;
  onClose: () => void;
}

export function NewMovementDialog({ accounts, categories, defaultAccount, onClose }: NewMovementDialogProps) {
  const [type, setType] = useState<MovementType>('EXPENSE');
  const [amount, setAmount] = useState('');
  const [idAccount, setIdAccount] = useState(defaultAccount || (accounts[0]?.id ?? ''));
  const [idCategory, setIdCategory] = useState('');
  const [occurredOn, setOccurredOn] = useState(today());
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState<{ amount?: string; date?: string }>({});
  const createMovement = useCreateMovement();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const value = parsePositiveMoney(amount);
    const badDate = occurredOn ? undefined : 'Elige una fecha';
    setErrors({
      amount: value === undefined ? 'Escribe un monto mayor que cero, como 25.000' : undefined,
      date: badDate,
    });

    if (value === undefined || badDate) {
      focusField(e.currentTarget, value === undefined ? 'amount' : 'date');
      return;
    }

    createMovement.mutate(
      {
        type,
        amount: value,
        idAccount,
        idCategory: idCategory || null,
        idSavingGoal: null,
        occurredOn,
        note: note.trim() || null,
      },
      { onSuccess: onClose },
    );
  }

  return (
    <Dialog title="Nuevo movimiento" onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="grid gap-4">
        <div role="group" aria-label="Tipo" className="grid grid-cols-2 gap-1 rounded-control bg-canvas p-1">
          {(['EXPENSE', 'INCOME'] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={type === option}
              onClick={() => setType(option)}
              className={`min-h-11 rounded-lg text-sm font-semibold ${type === option ? 'bg-white text-brand shadow-sm' : 'text-muted'}`}
            >
              {option === 'EXPENSE' ? 'Gasto' : 'Ingreso'}
            </button>
          ))}
        </div>

        <TextField
          label="Monto (COP)"
          name="amount"
          inputMode="decimal"
          placeholder="Ej. 25.000"
          autoFocus
          value={amount}
          error={errors.amount}
          onChange={(e) => {
            setAmount(e.target.value);
            setErrors({ ...errors, amount: undefined });
          }}
        />

        <SelectField label="Cuenta" value={idAccount} onChange={(e) => setIdAccount(e.target.value)}>
          {accounts.map((account) => (
            <option key={account.id} value={account.id}>
              {account.name}
            </option>
          ))}
        </SelectField>

        <SelectField label="Categoría (opcional)" value={idCategory} onChange={(e) => setIdCategory(e.target.value)}>
          <option value="">Sin categoría</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </SelectField>

        <TextField
          label="Fecha"
          name="date"
          type="date"
          value={occurredOn}
          error={errors.date}
          onChange={(e) => {
            setOccurredOn(e.target.value);
            setErrors({ ...errors, date: undefined });
          }}
        />

        <TextField
          label="Nota (opcional)"
          placeholder="Ej. Almuerzo"
          maxLength={RULES.movementNote.max}
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        <ErrorAlert error={createMovement.error} />

        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" disabled={createMovement.isPending}>
            {createMovement.isPending ? 'Guardando…' : 'Guardar'}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
