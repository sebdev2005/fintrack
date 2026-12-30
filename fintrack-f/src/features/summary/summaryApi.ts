import { useQuery } from '@tanstack/react-query';
import { apiFetch } from '../../lib/apiClient';

// Lo que devuelve el backend (SummaryResponse). Los aportes a metas no cuentan como gasto
export interface Summary {
  month: string;
  income: number;
  expenses: number;
  balance: number;
  expensesByCategory: { idCategory: string | null; total: number }[];
}

export function useSummary(month: string) {
  return useQuery({
    queryKey: ['summary', month],
    queryFn: () => apiFetch<Summary>(`/api/summary?month=${month}`),
  });
}
