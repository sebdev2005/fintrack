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