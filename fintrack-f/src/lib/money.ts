const formatter = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

// 1500000 -> "$ 1.500.000"
export function formatMoney(amount: number): string {
  return formatter.format(amount);
}

// "1.500.000,50" -> 1500000.5. Devuelve undefined si no es un monto válido.
// El punto separa miles y la coma, decimales (máximo 4, como en el backend)
export function parseMoney(text: string): number | undefined {
  const value = text.trim();
  if (!/^-?(\d{1,3}(\.\d{3}){1,3}|\d{1,12})(,\d{1,4})?$/.test(value)) return undefined;
  return Number(value.replaceAll('.', '').replace(',', '.'));
}

// Para montos que el backend exige mayores que cero
export function parsePositiveMoney(text: string): number | undefined {
  const amount = parseMoney(text);
  return amount !== undefined && amount > 0 ? amount : undefined;
}
