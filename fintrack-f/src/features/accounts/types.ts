// Mismos valores que el enum AccountType de Java, con su nombre para mostrar
export const ACCOUNT_TYPES = {
  SAVINGS: 'Cuenta de ahorros',
  CHECKING: 'Cuenta corriente',
  CASH: 'Efectivo',
  CREDIT: 'Tarjeta de crédito',
};

export type AccountType = keyof typeof ACCOUNT_TYPES;

// Lo que devuelve el backend (AccountResponse)
export interface Account {
  id: string;
  name: string;
  type: AccountType;
  initialBalance: number;
  color: string | null;
  bank: string | null;
  active: boolean;
  createdAt: string;
}

// Lo que se envía para crear una (AccountRequest)
export interface NewAccount {
  name: string;
  type: AccountType;
  initialBalance: number;
  color: string;
  bank: string | null;
}
