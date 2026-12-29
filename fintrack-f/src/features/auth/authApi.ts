import { supabase } from '../../lib/supabase';

export async function signIn(email: string, password: string): Promise<void> {
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    throw new Error(loginErrorMessage(error.code));
  }
}

export async function signOut(): Promise<void> {
  const { error } = await supabase.auth.signOut();

  if (error) {
    throw new Error('No se pudo cerrar la sesión');
  }
}

function loginErrorMessage(code: string | undefined): string {
  switch (code) {
    case 'invalid_credentials':
      return 'Correo o contraseña incorrectos';
    case 'email_not_confirmed':
      return 'Confirma tu correo antes de entrar';
    default:
      return 'No se pudo iniciar sesión. Inténtalo de nuevo';
  }
}

export async function signInWithGoogle(): Promise<void> {
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${window.location.origin}/login` },
  });

  if (error) {
    throw new Error('No se pudo abrir el acceso con Google');
  }
}
// Supabase envía un correo con un enlace que abre /reset-password
export async function requestPasswordReset(email: string): Promise<void> {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  });

  if (error) {
    throw new Error(
      error.status === 429
        ? 'Se enviaron demasiados correos. Espera un rato e inténtalo de nuevo'
        : 'No se pudo enviar el correo. Inténtalo de nuevo',
    );
  }
}

export async function updatePassword(password: string): Promise<void> {
  const { error } = await supabase.auth.updateUser({ password });

  if (error) {
    throw new Error(passwordErrorMessage(error.code));
  }
}

function passwordErrorMessage(code: string | undefined): string {
  switch (code) {
    case 'same_password':
      return 'La contraseña nueva debe ser distinta de la anterior';
    case 'weak_password':
      return 'Esa contraseña es muy fácil de adivinar. Prueba con otra';
    default:
      return 'No se pudo cambiar la contraseña. Pide un enlace nuevo';
  }
}