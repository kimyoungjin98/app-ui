import type { ComponentPropsWithRef, ReactNode } from 'react';
type RowContent = {
  title: string;
  description?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
};
export type ListRowProps = RowContent &
  (
    | (Omit<ComponentPropsWithRef<'button'>, 'title' | 'children'> & {
        onClick: NonNullable<ComponentPropsWithRef<'button'>['onClick']>;
      })
    | (Omit<ComponentPropsWithRef<'div'>, 'title' | 'children' | 'onClick'> & { onClick?: never })
  );
export function ListRow({
  title,
  description,
  leading,
  trailing,
  className = '',
  ...props
}: ListRowProps) {
  const content = (
    <>
      {leading && (
        <span className="ds:shrink-0" aria-hidden="true">
          {leading}
        </span>
      )}
      <span className="ds:min-w-0 ds:flex-1 ds:text-left">
        <span className="ds:block ds:text-[15px] ds:font-medium ds:leading-6 ds:break-words">
          {title}
        </span>
        {description && (
          <span className="ds:block ds:text-sm ds:leading-6 ds:text-muted ds:break-words">
            {description}
          </span>
        )}
      </span>
      {trailing && <span className="ds:shrink-0 ds:text-sm ds:text-muted">{trailing}</span>}
      {props.onClick && (
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="ds:shrink-0 ds:text-muted"
        >
          <path d="m9 6 6 6-6 6" />
        </svg>
      )}
    </>
  );
  const classes = `ds:flex ds:min-h-16 ds:w-full ds:items-center ds:gap-3 ds:rounded-md ds:border-0 ds:bg-transparent ds:px-3 ds:py-3 ds:text-content ${className}`;
  if (props.onClick)
    return (
      <button
        {...(props as ComponentPropsWithRef<'button'>)}
        type={(props as ComponentPropsWithRef<'button'>).type ?? 'button'}
        className={`${classes} ds:hover:bg-subtle ds:disabled:opacity-45`}
      >
        {content}
      </button>
    );
  return (
    <div {...(props as ComponentPropsWithRef<'div'>)} className={classes}>
      {content}
    </div>
  );
}
