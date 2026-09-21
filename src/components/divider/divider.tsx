import type { ComponentPropsWithRef } from 'react';
export type DividerProps = ComponentPropsWithRef<'hr'>;
export function Divider({ className = '', ...props }: DividerProps) {
  return (
    <hr
      {...props}
      className={`ds:m-0 ds:w-full ds:border-0 ds:border-t ds:border-solid ds:border-border ${className}`}
    />
  );
}
