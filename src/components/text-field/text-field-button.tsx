import { textFieldStyles, textFieldParts } from './text-field.styles';
import { useId, useState, type ComponentPropsWithRef, type ReactNode } from 'react';
import { FieldMessage } from './text-field-message';
import type { TextFieldVariant } from './text-field.types';
import Icon from '../icon/icon';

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
  style,
  ...props
}: TextFieldButtonProps) {
  const generated = useId();
  const buttonId = id ?? generated;
  const hasValue = value !== undefined && String(value).length > 0;
  const [focused, setFocused] = useState(false);
  const styles = textFieldStyles(variant, props.disabled, false, focused);
  return (
    <div
      className="ds-text-field"
      style={styles.root}
      data-variant={variant}
      data-disabled={props.disabled || undefined}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      {label && (
        <label
          htmlFor={buttonId}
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
          style={{ ...styles.control, ...textFieldParts.button, ...style }}
        >
          <span
            className={hasValue ? undefined : 'ds-text-field__placeholder'}
            style={hasValue ? undefined : textFieldParts.placeholder}
          >
            {hasValue ? value : placeholder}
          </span>
          {right ?? (
            <span
              style={{ width: 24, height: 24, flexShrink: 0, color: 'var(--ds-field-placeholder)' }}
            >
              <Icon name="chevron-down" className="size-6" aria-hidden />
            </span>
          )}
        </button>
      </div>
      <FieldMessage id={`${buttonId}-hint`} hasError={false}>
        {help}
      </FieldMessage>
    </div>
  );
}
