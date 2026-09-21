import type { TextFieldProps } from './text-field.types';

export function getInputValue(
  value: TextFieldProps['value'],
  defaultValue: TextFieldProps['defaultValue'],
) {
  return String(value ?? defaultValue ?? '');
}
