import type { ComponentProps } from 'react';

const variants = {
  primary: 'bg-brand text-white hover:bg-brand-dark disabled:bg-muted',
  secondary: 'border border-line bg-white text-ink hover:bg-brand-soft disabled:text-muted',
};

// Acepta todo lo que acepta un <button> normal, más "variant"
interface ButtonProps extends ComponentProps<'button'> {
  variant?: keyof typeof variants;
}

export function Button({ variant = 'primary', type = 'button', className = '', ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-control px-4 text-sm font-semibold transition-colors disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...rest}
    />
  );
}
