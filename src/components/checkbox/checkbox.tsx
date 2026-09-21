import type { ComponentPropsWithRef } from 'react';
export type CheckboxProps = Omit<ComponentPropsWithRef<'input'>, 'type' | 'size'> & {
  label: string;
  onCheckedChange?: (checked: boolean) => void;
};
export function Checkbox({
  label,
  onCheckedChange,
  onChange,
  className = '',
  ...props
}: CheckboxProps) {
  return (
    <label
      className={`ds:flex ds:min-h-11 ds:cursor-pointer ds:items-center ds:gap-3 ds:text-sm ds:leading-6 ds:text-content ${props.disabled ? 'ds:cursor-not-allowed ds:opacity-50' : ''}`}
    >
      <input
        {...props}
        type="checkbox"
        onChange={(event) => {
          onChange?.(event);
          onCheckedChange?.(event.target.checked);
        }}
        className={`ds:m-0 ds:size-5 ds:shrink-0 ds:accent-primary ${className}`}
      />
      {label}
    </label>
  );
}
