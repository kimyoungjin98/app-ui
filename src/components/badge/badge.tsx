import type { ComponentPropsWithRef } from 'react';
export type BadgeProps = ComponentPropsWithRef<'span'> & {
  tone?: 'primary' | 'neutral' | 'success' | 'danger';
};
const tones = {
  primary: 'ds:bg-primary-soft ds:text-primary-text',
  neutral: 'ds:bg-subtle ds:text-muted',
  success: 'ds:bg-success-soft ds:text-success',
  danger: 'ds:bg-danger-soft ds:text-danger',
};
export function Badge({ tone = 'primary', className = '', ...props }: BadgeProps) {
  return (
    <span
      {...props}
      className={`ds:inline-flex ds:items-center ds:rounded-sm ds:px-2 ds:py-1 ds:text-xs ds:font-semibold ds:leading-4 ${tones[tone]} ${className}`}
    />
  );
}
