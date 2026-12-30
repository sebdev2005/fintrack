import { useState, type FormEvent } from 'react';
import { Button } from '../../components/Button';
import { Dialog } from '../../components/Dialog';
import { ErrorAlert } from '../../components/ErrorAlert';
import { TextField } from '../../components/TextField';
import { today } from '../../lib/dates';
import { parsePositiveMoney } from '../../lib/money';
import { RULES } from '../../lib/rules';
import { focusField } from '../../lib/validation';
import { useCreateSavingGoal } from './savingGoalsApi';

interface FieldErrors {
  purpose?: string;
  target?: string;
  deadline?: string;
  contribution?: string;
}

export function NewSavingGoalDialog({ onClose }: { onClose: () => void }) {
  const [purpose, setPurpose] = useState('');
  const [target, setTarget] = useState('');
  const [deadline, setDeadline] = useState('');
  const [contribution, setContribution] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const createGoal = useCreateSavingGoal();

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const targetAmount = parsePositiveMoney(target);
    const periodicContribution = contribution.trim() ? parsePositiveMoney(contribution) : null;

    const found: FieldErrors = {
      purpose: purpose.trim() ? undefined : '¿Para qué vas a ahorrar?',
      target: targetAmount === undefined ? 'Escribe un monto mayor que cero, como 3.000.000' : undefined,
      deadline: deadline && deadline < today() ? 'Esa fecha ya pasó' : undefined,
      contribution: periodicContribution === undefined ? 'Escribe un monto como 200.000, o déjalo vacío' : undefined,
    };
    setErrors(found);

    // El primer campo con error, si hay alguno
    const firstBad = (Object.keys(found) as (keyof FieldErrors)[]).find((field) => found[field]);
    if (firstBad || targetAmount === undefined || periodicContribution === undefined) {
      if (firstBad) focusField(e.currentTarget, firstBad);
      return;
    }

    createGoal.mutate(
      { purpose: purpose.trim(), targetAmount, deadline: deadline || null, periodicContribution },
      { onSuccess: onClose },
    );
  }

  return (
    <Dialog title="Nueva meta de ahorro" onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="grid gap-4">
        <TextField
          label="¿Para qué es?"
          name="purpose"
          placeholder="Ej. Viaje a Cartagena"
          maxLength={RULES.goalPurpose.max}
          value={purpose}
          error={errors.purpose}
          onChange={(e) => {
            setPurpose(e.target.value);
            setErrors({ ...errors, purpose: undefined });
          }}
        />
        <TextField
          label="Monto objetivo (COP)"
          name="target"
          inputMode="decimal"
          placeholder="Ej. 3.000.000"
          value={target}
          error={errors.target}
          onChange={(e) => {
            setTarget(e.target.value);
            setErrors({ ...errors, target: undefined });
          }}
        />
        <TextField
          label="Fecha límite (opcional)"
          name="deadline"
          type="date"
          min={today()}
          value={deadline}
          error={errors.deadline}
          onChange={(e) => {
            setDeadline(e.target.value);
            setErrors({ ...errors, deadline: undefined });
          }}
        />
        <TextField
          label="Aporte planeado (opcional, COP)"
          name="contribution"
          inputMode="decimal"
          placeholder="Ej. 200.000"
          value={contribution}
          error={errors.contribution}
          onChange={(e) => {
            setContribution(e.target.value);
            setErrors({ ...errors, contribution: undefined });
          }}
        />

        <ErrorAlert error={createGoal.error} />

        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" disabled={createGoal.isPending}>
            {createGoal.isPending ? 'Guardando…' : 'Guardar'}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
