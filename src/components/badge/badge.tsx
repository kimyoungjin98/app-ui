import type { ComponentPropsWithRef } from 'react';
export type BadgeProps = ComponentPropsWithRef<'span'> & {
  tone?: 'primary' | 'neutral' | 'success' | 'danger';
  /** weak: soft background (default). fill: strong background for a status that must stand out. */
  variant?: 'weak' | 'fill';
};
const tones = {
  weak: {
    primary: 'ds:bg-primary-soft ds:text-primary-text',
    neutral: 'ds:bg-subtle ds:text-muted',
    success: 'ds:bg-success-soft ds:text-success',
    danger: 'ds:bg-danger-soft ds:text-danger',
  },
  // Text uses the surface color so it stays readable when dark mode lightens the tone colors.
  fill: {
    primary: 'ds:bg-primary ds:text-on-primary',
    neutral: 'ds:bg-muted ds:text-surface',
    success: 'ds:bg-success ds:text-surface',
    danger: 'ds:bg-danger ds:text-surface',
  },
};
export function Badge({ tone = 'primary', variant = 'weak', className = '', ...props }: BadgeProps) {
  return (
    <span
      {...props}
      className={`ds:inline-flex ds:items-center ds:rounded-sm ds:px-2 ds:py-1 ds:text-xs ds:font-semibold ds:leading-4 ${tones[variant][tone]} ${className}`}
    />
  );
}
