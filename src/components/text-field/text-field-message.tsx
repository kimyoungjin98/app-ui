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
      className="ds-text-field__help"
      style={{
        ...textFieldParts.help,
        color: hasError ? 'var(--ds-field-error)' : 'var(--ds-muted)',
      }}
      data-error={hasError || undefined}
    >
      {children}
    </p>
  );
}
