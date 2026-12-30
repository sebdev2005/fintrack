import type { ReactNode } from 'react';
import { Icon, type IconName } from '../components/Icon';

interface AccessLayoutProps {
  icon: IconName;
  title: string;
  description: string;
  children: ReactNode;
}

// Marco de las pantallas sin sesión: login y, después, registro y recuperación
export function AccessLayout({ icon, title, description, children }: AccessLayoutProps) {
  return (
    <main className="grid min-h-dvh lg:grid-cols-[1.08fr_1fr]">
      <aside className="hidden flex-col justify-between bg-brand-deep p-10 text-white lg:flex xl:p-14">
        <p className="flex items-center gap-3 text-2xl font-extrabold tracking-[-.06em]">
          <span className="grid size-10 place-items-center rounded-[11px] bg-brand-soft text-brand">
            <Icon name="logo" size={23} />
          </span>
          FinTrack
        </p>

        <div className="max-w-xl py-14">
          <p className="mb-4 text-sm font-bold tracking-[.13em] text-[#c2dfc6]">FINANZAS PERSONALES</p>
          <p className="text-[clamp(2.8rem,4.9vw,5.2rem)] leading-[.99] font-extrabold tracking-[-.07em]">
            Tu dinero,
            <br />
            en perspectiva<span className="text-[#a8d5a9]">.</span>
          </p>
          <p className="mt-6 max-w-[37ch] leading-relaxed text-[#dcece0]">
            Consulta tus cuentas, organiza tus gastos y sigue el progreso de tus metas de ahorro en un solo lugar.
          </p>
          <Chart />
        </div>

        <p className="text-sm text-[#dcf0e0]">FinTrack · Finanzas personales</p>
      </aside>

      <div className="flex flex-col px-5 py-6 sm:px-9">
        <p className="flex items-center gap-2.5 text-xl font-extrabold tracking-[-.06em] lg:hidden">
          <span className="grid size-9 place-items-center rounded-[10px] bg-brand text-white">
            <Icon name="logo" />
          </span>
          FinTrack
        </p>

        <section className="m-auto w-full max-w-[440px] rounded-panel border border-line bg-white p-5 shadow-[0_2px_4px_#203b2810] sm:p-8">
          <span className="grid size-10 place-items-center rounded-[10px] bg-brand-soft text-brand">
            <Icon name={icon} size={19} />
          </span>
          <h1 className="mt-4 text-[clamp(1.7rem,3vw,2.2rem)] leading-tight font-extrabold tracking-[-.05em]">
            {title}
          </h1>
          <p className="mt-2 mb-6 text-sm leading-relaxed text-muted">{description}</p>
          {children}
        </section>
      </div>
    </main>
  );
}

// Dibujo decorativo del panel verde
function Chart() {
  const line = 'M2 132C55 134 74 94 112 94S174 118 214 102 270 50 312 51 370 75 404 55 451 24 478 14';

  return (
    <svg viewBox="0 0 480 166" className="mt-10 w-full max-w-[480px]" fill="none" aria-hidden="true">
      <path d="M1 30h478M1 74h478M1 118h478M1 162h478" stroke="#adcfb4" strokeOpacity=".27" strokeDasharray="4 6" />
      <path d={`${line}V163H2Z`} fill="#c2e5ba" fillOpacity=".14" />
      <path d={line} stroke="#c2e5ba" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
