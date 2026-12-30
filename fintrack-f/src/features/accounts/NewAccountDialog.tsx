import { useState, type FormEvent } from 'react';
import { Button } from '../../components/Button';
import { Dialog } from '../../components/Dialog';
import { SelectField } from '../../components/SelectField';
import { TextField } from '../../components/TextField';
import { errorMessage } from '../../lib/errors';
import { parseMoney } from '../../lib/money';
import { RULES } from '../../lib/rules';
import { focusField } from '../../lib/validation';
import { useCreateAccount } from './accountsApi';
import { ACCOUNT_TYPES, type AccountType } from './types';

const COLORS = {
  '#286545': 'Verde bosque',
  '#704c87': 'Violeta',
  '#8a602b': 'Ocre',
  '#3b6191': 'Azul',
};

export function NewAccountDialog({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState('');
  const [type, setType] = useState<AccountType>('SAVINGS');
  const [bank, setBank] = useState('');
  const [color, setColor] = useState('#286545');
  const [balance, setBalance] = useState('0');
  const [errors, setErrors] = useState<{ name?: string; balance?: string }>({});
  const createAccount = useCreateAccount();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const initialBalance = parseMoney(balance);
    const badName = name.trim() ? undefined : 'Ponle un nombre a la cuenta';
    const badBalance = initialBalance === undefined ? 'Escribe un monto como 1.500.000' : undefined;
    setErrors({ name: badName, balance: badBalance });

    if (badName || initialBalance === undefined) {
      focusField(e.currentTarget, badName ? 'name' : 'balance');
      return;
    }

    createAccount.mutate(
      { name: name.trim(), type, initialBalance, color, bank: bank.trim() || null },
      { onSuccess: onClose },
    );
  }

  return (
    <Dialog title="Nueva cuenta" onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="grid gap-4">
        <TextField
          label="Nombre"
          name="name"
          placeholder="Ej. Bancolombia"
          maxLength={RULES.accountName.max}
          value={name}
          error={errors.name}
          onChange={(e) => {
            setName(e.target.value);
            setErrors({ ...errors, name: undefined });
          }}
        />

        <SelectField label="Tipo de cuenta" value={type} onChange={(e) => setType(e.target.value as AccountType)}>
          {Object.entries(ACCOUNT_TYPES).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </SelectField>

        <TextField label="Banco (opcional)" value={bank} onChange={(e) => setBank(e.target.value)} />

        <SelectField label="Color" value={color} onChange={(e) => setColor(e.target.value)}>
          {Object.entries(COLORS).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </SelectField>

        <TextField
          label="Saldo inicial (COP)"
          name="balance"
          value={balance}
          error={errors.balance}
          onChange={(e) => {
            setBalance(e.target.value);
            setErrors({ ...errors, balance: undefined });
          }}
        />

        {createAccount.isError && (
          <p role="alert" className="rounded-lg bg-danger-soft p-3 text-sm font-semibold text-danger">
            {errorMessage(createAccount.error)}
          </p>
        )}

        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" disabled={createAccount.isPending}>
            {createAccount.isPending ? 'Guardando…' : 'Guardar'}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
