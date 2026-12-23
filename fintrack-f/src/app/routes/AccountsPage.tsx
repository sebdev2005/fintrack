import { supabase } from '../../lib/supabase';

export default function AccountsPage() {
  return (
    <main style={{ textAlign: 'center' }}>
      <h1>Mis cuentas</h1>
      <button onClick={() => supabase.auth.signOut()}>Salir</button>
    </main>
  );
}