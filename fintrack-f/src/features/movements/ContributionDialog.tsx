import { useState, type FormEvent } from 'react';
import { Button } from '../../components/Button';
import { Dialog } from '../../components/Dialog';
import { ErrorAlert } from '../../components/ErrorAlert';
import { SelectField } from '../../components/SelectField';
import { TextField } from '../../components/TextField';
import { today } from '../../lib/dates';
import { parsePositiveMoney } from '../../lib/money';
import { focusField } from '../../lib/validation';
import { useCreateMovement } from './movementsApi';

interface ContributionDialogProps {
  goal: { id: string; purpose: string };
  accounts: { id: string; name: string }[];
  onClose: () => void;
}

// Un aporte es un gasto con idSavingGoal: sale de la cuenta y el backend lo suma a la meta
export function ContributionDialog({ goal, accounts, onClose }: ContributionDialogProps) {
  const [amount, setAmount] = useState('');
  const [idAccount, setIdAccount] = useState(accounts[0]?.id ?? '');
  const [amountError, setAmountError] = useState<string>();
  const createMovement = useCreateMovement();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const value = parsePositiveMoney(amount);
    if (value === undefined) {
      setAmountError('Escribe un monto mayor que cero, como 200.000');
      focusField(e.currentTarget, 'amount');
      return;
    }

    createMovement.mutate(
      {
        type: 'EXPENSE',
        amount: value,
        idAccount,
        idCategory: null,
        idSavingGoal: goal.id,
        occurredOn: today(),
        note: null,
      },
      { onSuccess: onClose },
    );
  }

  return (
    <Dialog title={`Aportar a ${goal.purpose}`} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="grid gap-4">
        <TextField
          label="Monto (COP)"
          name="amount"
          inputMode="decimal"
          placeholder="Ej. 200.000"
          autoFocus
          value={amount}
          error={amountError}
          onChange={(e) => {
            setAmount(e.target.value);
            setAmountError(undefined);
          }}
        />

        <SelectField label="Sale de la cuenta" value={idAccount} onChange={(e) => setIdAccount(e.target.value)}>
          {accounts.map((account) => (
            <option key={account.id} value={account.id}>
              {account.name}
            </option>
          ))}
        </SelectField>

        <ErrorAlert error={createMovement.error} />

        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" disabled={createMovement.isPending}>
            {createMovement.isPending ? 'Guardando…' : 'Aportar'}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
