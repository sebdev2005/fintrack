import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '../../lib/apiClient';

export type MovementType = 'INCOME' | 'EXPENSE';

// Lo que devuelve el backend (MovementResponse)
export interface Movement {
  id: string;
  idAccount: string;
  idCategory: string | null;
  idSavingGoal: string | null; // con valor = es un aporte a una meta
  type: MovementType;
  amount: number; // siempre positivo: el signo lo da "type"
  occurredOn: string;
  note: string | null;
  createdAt: string;
}

// Lo que se envía (MovementRequest)
export type NewMovement = Omit<Movement, 'id' | 'createdAt'>;

export function useMovements() {
  return useQuery({
    queryKey: ['movements'],
    queryFn: () => apiFetch<Movement[]>('/api/movements'),
  });
}

export function useCreateMovement() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (movement: NewMovement) =>
      apiFetch<Movement>('/api/movements/save', { method: 'POST', body: JSON.stringify(movement) }),
    // Un movimiento cambia el saldo, el resumen y quizá una meta: se refresca todo
    onSuccess: () => queryClient.invalidateQueries(),
  });
}
