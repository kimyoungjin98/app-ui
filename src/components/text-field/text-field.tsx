import { textFieldStyles, textFieldParts } from './text-field.styles';
import { useId, useState } from 'react';
import { TextFieldButton } from './text-field-button';
import { TextFieldClearable } from './text-field-clearable';
import { FieldMessage } from './text-field-message';
import { TextFieldPassword } from './text-field-password';
import type { TextFieldProps } from './text-field.types';
import { getInputValue } from './text-field.utils';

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
  error,
  id,
  className = '',
  value,
  defaultValue,
  onChange,
  style,
  'aria-describedby': describedBy,
  ...props
}: TextFieldProps) {
  const generated = useId();
  const inputId = id ?? generated;
  const hint = error || help;
  const invalid = hasError || Boolean(error);
  const [inputValue, setInputValue] = useState(getInputValue(value, defaultValue));
  const hasValue = String(value ?? inputValue).length > 0;
  const hintId = `${inputId}-hint`;
  const describedByIds =
    [describedBy, hint ? hintId : undefined].filter(Boolean).join(' ') || undefined;

  const [focused, setFocused] = useState(false);
  const search = props.type === 'search';
  const styles = textFieldStyles(variant, props.disabled, invalid, focused, search);

  return (
    <div
      className="ds-text-field"
      data-variant={variant}
      data-error={invalid || undefined}
      data-disabled={props.disabled || undefined}
      style={{
        ...styles.root,
        ...(paddingTop !== undefined ? { paddingTop } : {}),
        ...(paddingBottom !== undefined ? { paddingBottom } : {}),
      }}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      {label && (
        <label
          htmlFor={inputId}
          className="ds-text-field__label"
          style={{
            ...styles.label,
            visibility: labelOption === 'sustain' || hasValue ? 'visible' : 'hidden',
          }}
        >
          {label}
        </label>
      )}
      <div className="ds-text-field__body" style={styles.body}>
        <div className="ds-text-field__control" style={styles.control}>
          {prefix && (
            <span
              className="ds-text-field__affix"
              style={search ? textFieldParts.searchAffix : textFieldParts.affix}
            >
              {prefix}
            </span>
          )}
          <input
            {...props}
            id={inputId}
            aria-label={props['aria-label'] ?? label}
            value={value}
            {...(value === undefined ? { defaultValue } : {})}
            aria-invalid={invalid || props['aria-invalid'] || undefined}
            aria-describedby={describedByIds}
            className={`ds-text-field__input ${className}`}
            style={{ ...textFieldParts.input, ...style }}
            onChange={(event) => {
              const nextValue = format ? format.transform(event.target.value) : event.target.value;
              if (value === undefined) setInputValue(nextValue);
              if (format && nextValue !== event.target.value) event.target.value = nextValue;
              onChange?.(event);
            }}
          />
          {suffix && (
            <span
              className="ds-text-field__affix"
              style={search ? textFieldParts.searchAffix : textFieldParts.affix}
            >
              {suffix}
            </span>
          )}
          {right && (
            <span className="ds-text-field__right" style={textFieldParts.right}>
              {right}
            </span>
          )}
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
