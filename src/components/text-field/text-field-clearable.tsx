import { textFieldParts } from './text-field.styles';
import { useState } from 'react';
import { TextField } from './text-field';
import { getInputValue } from './text-field.utils';
import type { TextFieldProps } from './text-field.types';

export type TextFieldClearableProps = Omit<TextFieldProps, 'right'> & { onClear?: () => void };

function ClearButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  return (
    <button
      type="button"
      aria-label="입력 내용 지우기"
      disabled={disabled}
      onClick={onClick}
      className="ds-text-field__action"
      style={textFieldParts.action}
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
