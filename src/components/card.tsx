import type { ComponentPropsWithRef } from 'react';
export type CardProps = ComponentPropsWithRef<'div'>;
export function Card({ className = '', ...props }: CardProps) {
  return (
    <div
      {...props}
      className={`ds:rounded-lg ds:border ds:border-solid ds:border-border ds:bg-surface ds:p-6 ds:shadow-card ${className}`}
    />
  );
}
