import type { CheckboxProps } from '../checkbox/checkbox';
export type SwitchProps = CheckboxProps;
export function Switch({
  label,
  onCheckedChange,
  onChange,
  className = '',
  ...props
}: SwitchProps) {
  return (
    <label
      className={`ds:relative ds:flex ds:min-h-11 ds:cursor-pointer ds:items-center ds:gap-3 ds:text-sm ds:leading-6 ds:text-content ${props.disabled ? 'ds:cursor-not-allowed ds:opacity-50' : ''}`}
    >
      <input
        {...props}
        type="checkbox"
        role="switch"
        onChange={(event) => {
          onChange?.(event);
          onCheckedChange?.(event.target.checked);
        }}
        className={`ds:peer ds:absolute ds:left-0 ds:top-0 ds:m-0 ds:h-full ds:w-12 ds:cursor-pointer ds:opacity-0 ${className}`}
      />
      <span
        aria-hidden="true"
        className="ds:pointer-events-none ds:flex ds:h-7 ds:w-12 ds:shrink-0 ds:items-center ds:rounded-full ds:bg-input-border ds:p-1 ds:transition-colors ds:duration-theme ds:peer-checked:bg-primary ds:peer-checked:direct-span:translate-x-5 ds:peer-checked:direct-span:bg-on-primary ds:peer-focus-visible:outline-3 ds:peer-focus-visible:outline-offset-3 ds:peer-focus-visible:outline-focus"
      >
        <span className="ds:block ds:size-5 ds:rounded-full ds:bg-white ds:shadow-sm ds:transition-transform ds:duration-theme" />
      </span>
      <span>{label}</span>
    </label>
  );
}
