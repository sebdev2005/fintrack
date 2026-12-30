import { useMutation, useQueries, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiFetch } from '../../lib/apiClient';
import type { Account, NewAccount } from './types';

export function useAccounts() {
  return useQuery({
    queryKey: ['accounts'],
    queryFn: () => apiFetch<Account[]>('/api/accounts'),
  });
}

function balanceQuery(idAccount: string) {
  return {
    queryKey: ['accounts', idAccount, 'balance'],
    queryFn: () => apiFetch<{ balance: number }>(`/api/movements/${idAccount}/balance`),
  };
}

export function useBalance(idAccount: string) {
  return useQuery(balanceQuery(idAccount));
}

// Suma los saldos de tus cuentas activas. Es undefined mientras falte alguno
export function useTotalBalance(accounts: Account[] | undefined): number | undefined {
  const balances = useQueries({ queries: (accounts ?? []).map((account) => balanceQuery(account.id)) });

  if (!accounts || balances.some((balance) => !balance.data)) return undefined;
  return balances.reduce((total, balance) => total + (balance.data?.balance ?? 0), 0);
}

export function useCreateAccount() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (account: NewAccount) =>
      apiFetch<Account>('/api/accounts/save', { method: 'POST', body: JSON.stringify(account) }),
    // La lista guardada ya está vieja: se vuelve a pedir
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['accounts'] }),
  });
}

export function useDeactivateAccount() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (idAccount: string) =>
      apiFetch<Account>(`/api/accounts/${idAccount}/deactivate`, { method: 'PATCH' }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['accounts'] }),
  });
}
