import { textFieldStyles, textFieldParts } from './text-field.styles';
import { useId, type ComponentPropsWithRef, type ReactNode } from 'react';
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
  ...props
}: TextFieldButtonProps) {
  const generated = useId();
  const buttonId = id ?? generated;
  const hasValue = value !== undefined && String(value).length > 0;
  const styles = textFieldStyles(variant, props.disabled);
  return (
    <div className={styles.root} data-variant={variant} data-disabled={props.disabled || undefined}>
      {label && (
        <label
          htmlFor={buttonId}
          className={styles.label}
          style={{ visibility: labelOption === 'sustain' || hasValue ? 'visible' : 'hidden' }}
        >
          {label}
        </label>
      )}
      <div className={styles.body}>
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
          className={`${styles.control} ${textFieldParts.button} ${className}`}
        >
          <span className={hasValue ? undefined : textFieldParts.placeholder}>
            {hasValue ? value : placeholder}
          </span>
          {right ?? <Icon name="chevron-down" className="size-6" aria-hidden />}
        </button>
      </div>
      <FieldMessage id={`${buttonId}-hint`} hasError={false}>
        {help}
      </FieldMessage>
    </div>
  );
}
