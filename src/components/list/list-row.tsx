import type { ComponentPropsWithRef, MouseEventHandler, ReactNode } from 'react';
import { cn } from '../../utils/cn';
import { Chevron } from '../controls/text-controls';

type ListRowBaseProps = {
  children: ReactNode;
  leading?: ReactNode;
  trailing?: ReactNode;
  arrow?: boolean;
};
type StaticListRowProps = Omit<ComponentPropsWithRef<'div'>, 'children' | 'onClick'> & {
  onClick?: never;
  disabled?: never;
};
type ClickableListRowProps = Omit<ComponentPropsWithRef<'button'>, 'children'> & {
  onClick: MouseEventHandler<HTMLButtonElement>;
};
export type ListRowProps = ListRowBaseProps & (StaticListRowProps | ClickableListRowProps);

const rowClasses =
  'ds-list-row ds:relative ds:flex ds:w-full ds:items-center ds:gap-3 ds:border-0 ds:bg-transparent ds:px-6 ds:py-3 ds:text-left ds:text-content ds:before:absolute ds:before:top-0 ds:before:right-0 ds:before:left-6 ds:before:h-px ds:before:bg-border';

export function ListRow({
  children,
  leading,
  trailing,
  arrow = false,
  className,
  onClick,
  ...props
}: ListRowProps) {
  const content = (
    <>
      {leading != null && <span className="ds:shrink-0">{leading}</span>}
      <span className="ds:min-w-0 ds:flex-1 ds:break-words">{children}</span>
      {trailing != null && <span className="ds:min-w-0 ds:shrink-0">{trailing}</span>}
      {arrow && <Chevron data-list-row-arrow="" className="ds:shrink-0 ds:text-muted" />}
    </>
  );

  if (onClick) {
    const buttonProps = props as ComponentPropsWithRef<'button'>;
    return (
      <button
        {...buttonProps}
        type={buttonProps.type ?? 'button'}
        onClick={onClick}
        className={cn(
          rowClasses,
          'ds:hover:bg-subtle ds:active:bg-subtle-pressed ds:disabled:cursor-not-allowed ds:disabled:opacity-45',
          className,
        )}
      >
        {content}
      </button>
    );
  }

  const divProps = props as ComponentPropsWithRef<'div'>;
  return (
    <div {...divProps} className={cn(rowClasses, className)}>
      {content}
    </div>
  );
}
