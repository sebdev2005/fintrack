import { useId, type ComponentProps } from 'react';

interface SelectFieldProps extends ComponentProps<'select'> {
  label: string;
}

export function SelectField({ label, ...rest }: SelectFieldProps) {
  const id = useId();

  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-semibold">
        {label}
      </label>
      <select id={id} className="min-h-12 w-full rounded-lg border border-line bg-white px-3 text-sm" {...rest} />
    </div>
  );
}
