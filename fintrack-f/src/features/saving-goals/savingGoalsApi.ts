import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '../../lib/apiClient';

// Lo que devuelve el backend (SavingGoalResponse)
export interface SavingGoal {
  id: string;
  purpose: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string | null;
  periodicContribution: number | null;
  active: boolean;
  createdAt: string;
}

// Lo que se envía (SavingGoalRequest). Toda meta empieza en cero
export type NewSavingGoal = Pick<SavingGoal, 'purpose' | 'targetAmount' | 'deadline' | 'periodicContribution'>;

export function useSavingGoals() {
  return useQuery({
    queryKey: ['saving-goals'],
    queryFn: () => apiFetch<SavingGoal[]>('/api/saving-goals'),
  });
}

export function useCreateSavingGoal() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (goal: NewSavingGoal) =>
      apiFetch<SavingGoal>('/api/saving-goals/save', { method: 'POST', body: JSON.stringify(goal) }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['saving-goals'] }),
  });
}

export function useDeactivateSavingGoal() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (idSavingGoal: string) =>
      apiFetch<SavingGoal>(`/api/saving-goals/${idSavingGoal}/deactivate`, { method: 'PATCH' }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['saving-goals'] }),
  });
}
