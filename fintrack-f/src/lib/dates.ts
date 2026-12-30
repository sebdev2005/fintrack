// Las fechas del backend son textos: "2026-12-29". No se pasan por new Date("2026-12-29"),
// porque lo toma como hora UTC y en Colombia mostraría el día anterior.

function toText(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

function toDate(text: string): Date {
  const [year, month, day = 1] = text.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function today(): string {
  return toText(new Date());
}

export function currentMonth(): string {
  return today().slice(0, 7);
}

// addMonths("2026-12", 1) -> "2027-01"
export function addMonths(month: string, amount: number): string {
  const date = toDate(month);
  date.setMonth(date.getMonth() + amount);
  return toText(date).slice(0, 7);
}

export function daysInMonth(month: string): number {
  const [year, number] = month.split('-').map(Number);
  return new Date(year, number, 0).getDate();
}

// "29 dic 2026"
export function formatDate(date: string): string {
  return toDate(date).toLocaleDateString('es-CO', { day: 'numeric', month: 'short', year: 'numeric' });
}

// "diciembre de 2026"
export function formatMonth(month: string): string {
  return toDate(month).toLocaleDateString('es-CO', { month: 'long', year: 'numeric' });
}
