import { useId, useState, type ComponentPropsWithRef, type ReactNode } from 'react';
import { getInputValue } from './text-field.utils';
import { TextFieldClearable } from './text-field-clearable';
import { TextFieldPassword } from './text-field-password';
import { TextFieldButton } from './text-field-button';
import { FieldMessage } from './text-field-message';

export type TextFieldVariant = 'box' | 'line' | 'big' | 'hero';

export type TextFieldProps = ComponentPropsWithRef<'input'> & {
  label?: string;
  variant?: TextFieldVariant;
  labelOption?: 'appear' | 'sustain';
  help?: ReactNode;
  hasError?: boolean;
  prefix?: string;
  suffix?: string;
  right?: ReactNode;
  paddingTop?: string | number;
  paddingBottom?: string | number;
  format?: { transform: (value: string) => string; reset?: (formattedValue: string) => string };
  description?: ReactNode;
  error?: string;
};

export function TextField({
  label,
  variant = 'box',
  labelOption = 'appear',
  help,
  hasError = false,
  prefix,
  suffix,
  right,
  paddingTop,
  paddingBottom,
  format,
  description,
  error,
  id,
  className = '',
  value,
  defaultValue,
  onChange,
  'aria-describedby': describedBy,
  ...props
}: TextFieldProps) {
  const generated = useId();
  const inputId = id ?? generated;
  const hint = error || help || description;
  const invalid = hasError || Boolean(error);
  const [inputValue, setInputValue] = useState(getInputValue(value, defaultValue));
  const hasValue = String(value ?? inputValue).length > 0;
  const hintId = `${inputId}-hint`;
  const describedByIds =
    [describedBy, hint ? hintId : undefined].filter(Boolean).join(' ') || undefined;

  return (
    <div
      className="ds-text-field"
      data-variant={variant}
      data-error={invalid || undefined}
      data-disabled={props.disabled || undefined}
      style={{ paddingTop, paddingBottom }}
    >
      {label && (
        <label
          htmlFor={inputId}
          className="ds-text-field__label"
          style={{ visibility: labelOption === 'sustain' || hasValue ? 'visible' : 'hidden' }}
        >
          {label}
        </label>
      )}
      <div className="ds-text-field__body">
        <div className="ds-text-field__control">
          {prefix && <span className="ds-text-field__affix">{prefix}</span>}
          <input
            {...props}
            id={inputId}
            aria-label={props['aria-label'] ?? label}
            value={value}
            {...(value === undefined ? { defaultValue } : {})}
            aria-invalid={invalid || props['aria-invalid'] || undefined}
            aria-describedby={describedByIds}
            className={`ds-text-field__input ${className}`}
            onChange={(event) => {
              const nextValue = format ? format.transform(event.target.value) : event.target.value;
              if (value === undefined) setInputValue(nextValue);
              if (format && nextValue !== event.target.value) event.target.value = nextValue;
              onChange?.(event);
            }}
          />
          {suffix && <span className="ds-text-field__affix">{suffix}</span>}
          {right && <span className="ds-text-field__right">{right}</span>}
        </div>
      </div>
      <FieldMessage id={hintId} hasError={invalid}>
        {hint}
      </FieldMessage>
    </div>
  );
}

export namespace TextField {
  export const Clearable = TextFieldClearable;
  export const Password = TextFieldPassword;
  export const Button = TextFieldButton;
}
