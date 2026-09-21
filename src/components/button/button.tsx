import type { ComponentPropsWithRef } from 'react';
export type ButtonProps = ComponentPropsWithRef<'button'> & {
  variant?: 'solid' | 'soft' | 'ghost';
  tone?: 'primary' | 'neutral' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
};
const sizes = {
  sm: 'ds:min-h-11 ds:px-4 ds:text-sm',
  md: 'ds:min-h-12 ds:px-5 ds:text-[15px]',
  lg: 'ds:min-h-14 ds:px-6 ds:text-base',
};
const tones = {
  primary: {
    solid: 'ds:bg-primary ds:text-on-primary ds:hover:bg-primary-hover',
    soft: 'ds:bg-primary-soft ds:text-primary-text',
    ghost: 'ds:bg-transparent ds:text-primary-text ds:hover:bg-primary-soft',
  },
  neutral: {
    solid: 'ds:bg-content ds:text-surface',
    soft: 'ds:bg-subtle ds:text-content',
    ghost: 'ds:bg-transparent ds:text-muted ds:hover:bg-subtle',
  },
  danger: {
    solid: 'ds:bg-danger ds:text-on-danger',
    soft: 'ds:bg-danger-soft ds:text-danger',
    ghost: 'ds:bg-transparent ds:text-danger ds:hover:bg-danger-soft',
  },
};
export function Button({
  variant = 'solid',
  tone = 'primary',
  size = 'md',
  loading = false,
  disabled,
  type = 'button',
  className = '',
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`ds:inline-flex ds:items-center ds:justify-center ds:gap-2 ds:rounded-md ds:border-0 ds:font-semibold ds:leading-6 ds:transition-colors ds:duration-(--ds-duration) ds:disabled:opacity-45 ${sizes[size]} ${tones[tone][variant]} ${className}`}
    >
      {loading && (
        <svg
          aria-hidden="true"
          className="ds:size-4 ds:animate-spin ds:motion-reduce:animate-none"
          viewBox="0 0 24 24"
          fill="none"
        >
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" opacity=".3" />
          <path
            d="M12 3a9 9 0 0 1 9 9"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      )}
      {children}
    </button>
  );
}
