// Cada función devuelve el mensaje de error, o undefined si el valor está bien

export function validateEmail(value: string): string | undefined {
  if (!value.trim()) return 'Escribe tu correo';
  if (!/^\S+@\S+\.\S+$/.test(value.trim())) return 'Ese correo no parece completo';
}

export function validateNewPassword(value: string): string | undefined {
  if (!value) return 'Escribe una contraseña nueva';
  if (value.length < 8) {
    const missing = 8 - value.length;
    return missing === 1 ? 'Te falta 1 carácter' : `Te faltan ${missing} caracteres`;
  }
}

// Lleva el cursor al campo que hay que corregir
export function focusField(form: HTMLFormElement, name: string): void {
  form.querySelector<HTMLInputElement>(`[name="${name}"]`)?.focus();
}
