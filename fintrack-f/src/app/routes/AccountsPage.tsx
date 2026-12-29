import { Button } from '../../components/Button';
import { signOut } from '../../features/auth';

export default function AccountsPage() {
  return (
    <main className="mx-auto grid max-w-md justify-items-center gap-4 p-10">
      <h1 className="text-3xl font-extrabold">Mis cuentas</h1>
      <Button variant="secondary" onClick={() => signOut()}>
        Salir
      </Button>
    </main>
  );
}
