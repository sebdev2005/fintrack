import { useId, type ComponentProps, type ReactNode } from 'react';
import { Icon, type IconName } from './Icon';

// Acepta todo lo que acepta un <input> normal, más lo de aquí
interface TextFieldProps extends ComponentProps<'input'> {
  label: string;
  icon?: IconName;
  error?: string;
  action?: ReactNode;
}

export function TextField({ label, icon, error, action, ...rest }: TextFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;

  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>

      <div className="relative">
        {icon && (
          <Icon
            name={icon}
            size={17}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted"
          />
        )}
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className={`min-h-12 w-full rounded-lg border px-3 text-sm transition-colors ${error ? 'border-danger bg-danger-soft' : 'border-line bg-white'} ${icon ? 'pl-10' : ''} ${action ? 'pr-12' : ''}`}
          {...rest}
        />
        {action && <div className="absolute top-0.5 right-0.5">{action}</div>}
      </div>

      {error && (
        <p id={errorId} className="flex items-center gap-1.5 text-sm font-semibold text-danger">
          <Icon name="alert" size={16} className="shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}
