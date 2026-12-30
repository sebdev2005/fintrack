import { useState } from 'react';
import { NavLink, Outlet } from 'react-router';
import { Button } from '../components/Button';
import { Icon, type IconName } from '../components/Icon';
import { signOut, useAuth } from '../features/auth';

// Cada pantalla nueva se agrega aquí
const links: { to: string; label: string; icon: IconName }[] = [
  { to: '/summary', label: 'Resumen', icon: 'home' },
  { to: '/movements', label: 'Movimientos', icon: 'arrows' },
  { to: '/accounts', label: 'Cuentas', icon: 'wallet' },
  { to: '/categories', label: 'Categorías', icon: 'tag' },
  { to: '/saving-goals', label: 'Metas de ahorro', icon: 'target' },
];

// Marco de las pantallas con sesión: menú, barra superior y la página en el <Outlet />
export function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-dvh">
      {menuOpen && (
        <button
          type="button"
          aria-label="Cerrar menú"
          onClick={closeMenu}
          className="fixed inset-0 z-20 bg-brand-deep/40 lg:hidden"
        />
      )}

      <aside
        id="menu"
        className={`${menuOpen ? 'flex' : 'hidden'} fixed inset-y-0 left-0 z-30 w-58 flex-col border-r border-line bg-white lg:flex`}
      >
        <p className="flex h-18 shrink-0 items-center gap-2.5 px-6 text-[23px] font-extrabold tracking-[-.065em]">
          <span className="grid size-9 place-items-center rounded-[10px] bg-brand text-white">
            <Icon name="logo" />
          </span>
          FinTrack
        </p>

        <nav aria-label="Principal" className="grid gap-0.5 px-4 pt-4">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={closeMenu}
              className={({ isActive }) =>
                `flex min-h-11 items-center gap-3 rounded-lg px-2.5 text-sm ${isActive ? 'bg-brand-soft font-bold text-brand' : 'font-medium text-muted hover:bg-canvas'}`
              }
            >
              <Icon name={link.icon} size={19} />
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="lg:pl-58">
        <header className="flex h-18 items-center gap-3 border-b border-line bg-white px-4 sm:px-7">
          <button
            type="button"
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            aria-controls="menu"
            onClick={() => setMenuOpen(true)}
            className="grid size-11 place-items-center rounded-lg hover:bg-brand-soft lg:hidden"
          >
            <Icon name="menu" />
          </button>
          <UserInfo />
        </header>

        <main className="mx-auto max-w-[1580px] px-4 py-6 sm:px-7 sm:py-7">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function UserInfo() {
  const auth = useAuth();
  if (auth.status !== 'signedIn') return null;

  const { user_metadata: data, email } = auth.session.user;
  const name: string = data.name ?? data.full_name ?? email ?? 'Mi cuenta';

  return (
    <div className="ml-auto flex min-w-0 items-center gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-soft text-sm font-bold text-brand uppercase">
        {name.charAt(0)}
      </span>
      <span className="hidden truncate text-sm font-bold sm:block">{name}</span>
      <Button variant="secondary" onClick={() => signOut()}>
        Salir
      </Button>
    </div>
  );
}
