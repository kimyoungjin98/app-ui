import { useId, type ComponentPropsWithRef } from 'react';
export type TextFieldProps = ComponentPropsWithRef<'input'> & {
  label: string;
  description?: string;
  error?: string;
};
export function TextField({
  label,
  description,
  error,
  id,
  className = '',
  'aria-describedby': describedBy,
  ...props
}: TextFieldProps) {
  const generated = useId();
  const inputId = id ?? generated;
  const hint = error || description;
  return (
    <div className="ds:flex ds:min-w-0 ds:flex-col ds:gap-2">
      <label htmlFor={inputId} className="ds:text-sm ds:font-semibold ds:leading-6 ds:text-content">
        {label}
      </label>
      <input
        {...props}
        id={inputId}
        aria-invalid={error ? true : props['aria-invalid']}
        aria-describedby={
          [describedBy, hint ? `${inputId}-hint` : undefined].filter(Boolean).join(' ') || undefined
        }
        className={`ds:min-h-12 ds:w-full ds:rounded-md ds:border ds:border-solid ds:bg-surface ds:px-4 ds:py-3 ds:text-base ds:leading-6 ds:text-content ds:placeholder:text-muted ds:disabled:bg-subtle ds:disabled:opacity-60 ${error ? 'ds:border-danger' : 'ds:border-input-border'} ${className}`}
      />
      {hint && (
        <p
          id={`${inputId}-hint`}
          className={`ds:m-0 ds:text-xs ds:leading-5 ${error ? 'ds:text-danger' : 'ds:text-muted'}`}
        >
          {hint}
        </p>
      )}
    </div>
  );
}
