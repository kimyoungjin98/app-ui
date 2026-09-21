import { useId, type ComponentPropsWithRef, type ReactNode } from 'react';
import type { TextFieldVariant } from './text-field';
import { FieldMessage } from './text-field-message';

export type TextFieldButtonProps = Omit<ComponentPropsWithRef<'button'>, 'children'> & {
  label?: string;
  variant?: TextFieldVariant;
  labelOption?: 'appear' | 'sustain';
  help?: ReactNode;
  right?: ReactNode;
  placeholder?: string;
};

export function TextFieldButton({
  label,
  variant = 'box',
  help,
  right,
  placeholder,
  className = '',
  labelOption = 'appear',
  value,
  id,
  ...props
}: TextFieldButtonProps) {
  const generated = useId();
  const buttonId = id ?? generated;
  const hasValue = value !== undefined && String(value).length > 0;
  return (
    <div
      className="ds-text-field"
      data-variant={variant}
      data-disabled={props.disabled || undefined}
    >
      {label && (
        <label
          htmlFor={buttonId}
          className="ds-text-field__label"
          style={{ visibility: labelOption === 'sustain' || hasValue ? 'visible' : 'hidden' }}
        >
          {label}
        </label>
      )}
      <div className="ds-text-field__body">
        <button
          {...props}
          id={buttonId}
          aria-label={props['aria-label'] ?? (hasValue ? String(value) : (placeholder ?? label))}
          value={value}
          aria-describedby={
            [props['aria-describedby'], help ? `${buttonId}-hint` : undefined]
              .filter(Boolean)
              .join(' ') || undefined
          }
          type={props.type ?? 'button'}
          className={`ds-text-field__control ds-text-field__button ${className}`}
        >
          <span className={hasValue ? undefined : 'ds-text-field__placeholder'}>
            {hasValue ? value : placeholder}
          </span>
          {right ?? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="m6 9 6 6 6-6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </button>
      </div>
      <FieldMessage id={`${buttonId}-hint`} hasError={false}>
        {help}
      </FieldMessage>
    </div>
  );
}
