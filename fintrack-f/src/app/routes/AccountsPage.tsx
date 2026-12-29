import { signOut } from '../../features/auth';

export default function AccountsPage() {
  return (
    <main style={{ textAlign: 'center' }}>
      <h1>Mis cuentas</h1>
      <button onClick={() => signOut()}>Salir</button>
    </main>
  );
}