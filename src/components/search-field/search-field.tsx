import { useRef } from 'react';
import { TextFieldClearable, type TextFieldClearableProps } from '../text-field/text-field-clearable';

export type SearchFieldProps = Omit<
  TextFieldClearableProps,
  | 'onClear'
  | 'prefix'
  | 'suffix'
  | 'variant'
  | 'label'
  | 'labelOption'
  | 'help'
  | 'error'
  | 'hasError'
  | 'paddingTop'
  | 'paddingBottom'
  | 'type'
> & {
  fixed?: boolean;
  takeSpace?: boolean;
  /** Floating pill on liquid glass, for a search field placed over content (e.g. with `fixed`). */
  glass?: boolean;
  onDeleteClick?: () => void;
};

const searchIcon = (
  <svg data-search-icon="" aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" fill="none">
    <circle cx="8.75" cy="8.75" r="5.75" stroke="currentColor" strokeWidth="1.7" />
    <path d="m13 13 4 4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export function SearchField({
  fixed = false,
  takeSpace = true,
  glass = false,
  onDeleteClick,
  ...props
}: SearchFieldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const field = (
    <div
      ref={containerRef}
      className={glass ? 'ds-search-field ds-search-field--glass' : 'ds-search-field'}
    >
      <TextFieldClearable
        {...props}
        aria-label={props['aria-label'] ?? props.placeholder ?? '검색'}
        type="search"
        variant="box"
        prefix={searchIcon}
        onClear={() => {
          const input = containerRef.current?.querySelector('input');
          if (input) {
            const valueSetter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set;
            valueSetter?.call(input, '');
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.focus();
          }
          onDeleteClick?.();
        }}
      />
    </div>
  );

  if (!fixed) return field;

  return (
    <>
      {takeSpace && <div data-search-field-spacer="" className="ds-search-field__spacer" aria-hidden="true" />}
      <div
        data-search-field-fixed=""
        className={glass ? 'ds-search-field__fixed ds-search-field__fixed--glass' : 'ds-search-field__fixed'}
      >
        {field}
      </div>
    </>
  );
}
