import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function PageHeader({ title, description, action }: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="mb-1.5 text-sm font-bold tracking-[.12em] text-brand">MI ESPACIO FINANCIERO</p>
        <h1 className="text-[clamp(1.85rem,3.1vw,2.55rem)] leading-tight font-extrabold tracking-[-.06em]">{title}</h1>
        <p className="mt-1.5 text-sm text-muted sm:text-base">{description}</p>
      </div>
      {action}
    </div>
  );
}
