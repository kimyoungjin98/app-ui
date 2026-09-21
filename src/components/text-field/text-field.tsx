import { useId, useState, type ComponentPropsWithRef, type ReactNode } from 'react';

type TextFieldVariant = 'box' | 'line' | 'big' | 'hero';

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

function getInputValue(
  value: TextFieldProps['value'],
  defaultValue: TextFieldProps['defaultValue'],
) {
  return String(value ?? defaultValue ?? '');
}

function FieldMessage({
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
    <p id={id} className="ds-text-field__help" data-error={hasError || undefined}>
      {children}
    </p>
  );
}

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

export type TextFieldClearableProps = Omit<TextFieldProps, 'right'> & { onClear?: () => void };

function ClearButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      aria-label="입력 내용 지우기"
      disabled={disabled}
      onClick={onClick}
      className="ds-text-field__action"
    >
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="10" cy="10" r="9" fill="currentColor" />
        <path d="m7 7 6 6m0-6-6 6" stroke="var(--ds-surface)" strokeWidth="1.5" />
      </svg>
    </button>
  );
}

export function TextFieldClearable({ onClear, ...props }: TextFieldClearableProps) {
  const [value, setValue] = useState(getInputValue(props.value, props.defaultValue));
  return (
    <TextField
      {...props}
      value={props.value ?? value}
      onChange={(event) => {
        if (props.value === undefined) setValue(event.target.value);
        props.onChange?.(event);
      }}
      right={
        String(props.value ?? value) ? (
          <ClearButton
            disabled={props.disabled || props.readOnly}
            onClick={() => {
              setValue('');
              onClear?.();
            }}
          />
        ) : undefined
      }
    />
  );
}

export type TextFieldPasswordProps = Omit<TextFieldProps, 'right'> & {
  onVisibilityChange?: (visible: boolean) => void;
};

export function TextFieldPassword({
  onVisibilityChange,
  type: _type,
  ...props
}: TextFieldPasswordProps) {
  const [visible, setVisible] = useState(false);
  return (
    <TextField
      {...props}
      type={visible ? 'text' : 'password'}
      right={
        <button
          type="button"
          aria-label={visible ? '비밀번호 숨기기' : '비밀번호 보기'}
          disabled={props.disabled}
          onClick={() => {
            const nextVisible = !visible;
            setVisible(nextVisible);
            onVisibilityChange?.(nextVisible);
          }}
          className="ds:border-0 ds:bg-transparent ds:px-1 ds:text-sm ds:text-muted"
        >
          {visible ? '숨기기' : '보기'}
        </button>
      }
    />
  );
}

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

export namespace TextField {
  export const Clearable = TextFieldClearable;
  export const Password = TextFieldPassword;
  export const Button = TextFieldButton;
}
