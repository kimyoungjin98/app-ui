import { textFieldParts } from './text-field.styles';
import type { ReactNode } from 'react';

export function FieldMessage({
  id,
  children,
  hasError,
}: {
  id: string;
  children: ReactNode;
  hasError: boolean;
}) {
  if (!children) return null;
  return (
    <p
      id={id}
      className={`${textFieldParts.help} ${hasError ? 'ds:text-field-error' : 'ds:text-muted'}`}
      data-error={hasError || undefined}
    >
      {children}
    </p>
  );
}
