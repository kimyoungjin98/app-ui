import {
  createContext,
  use,
  type ComponentPropsWithRef,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { cn } from '../../utils/cn';
import { GlassLensFilter, useGlassLens } from '../glass-lens/use-glass-lens';

export type SegmentedControlProps<T extends string = string> = Omit<
  ComponentPropsWithRef<'div'>,
  'aria-label' | 'onChange' | 'defaultValue' | 'role'
> & {
  /** Names the group. Pass a translated string. */
  'aria-label': string;
  /** Value of the selected item. */
  value: T;
  onValueChange: (value: T) => void;
  /** `SegmentedControl.Item` elements, two to five of them. */
  children: ReactNode;
};

export type SegmentedControlItemProps = Omit<
  ComponentPropsWithRef<'button'>,
  'value' | 'type' | 'role' | 'children'
> & {
  value: string;
  /** Label, and the item's accessible name. Pass a translated string. */
  children: ReactNode;
};

type SegmentedControlContextValue = { value: string; select: (value: string) => void };

const SegmentedControlContext = createContext<SegmentedControlContextValue | null>(null);

const ITEM_CLASS = 'ds-segmented-control__item';

export function SegmentedControlItem({
  value,
  disabled,
  className,
  onClick,
  children,
  ...props
}: SegmentedControlItemProps) {
  const context = use(SegmentedControlContext);
  if (!context) {
    throw new Error('SegmentedControl.Item must be rendered inside SegmentedControl');
  }
  const selected = context.value === value;

  return (
    <button
      {...props}
      type="button"
      role="radio"
      aria-checked={selected}
      // Roving focus: Tab lands on the selected item, arrow keys move between items.
      tabIndex={selected ? 0 : -1}
      disabled={disabled}
      data-active={selected ? '' : undefined}
      data-value={value}
      className={cn(ITEM_CLASS, className)}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented && !selected) {
          context.select(value);
        }
      }}
    >
      <span className="ds-segmented-control__label">{children}</span>
    </button>
  );
}

const NEXT_KEYS: Record<string, 1 | -1 | 'first' | 'last'> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
  Home: 'first',
  End: 'last',
};

function SegmentedControlRoot<T extends string = string>({
  value,
  onValueChange,
  className,
  onKeyDown,
  children,
  ref,
  ...props
}: SegmentedControlProps<T>) {
  const { rootRef, listRef, indicatorRef, lensRef, lensGlassRef, lensContentRef, filterRef, filterId } =
    useGlassLens('ds-segmented-control');

  // Arrow keys move the selection with the focus, like native radio buttons, and wrap around.
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    const key = NEXT_KEYS[event.key];
    const list = listRef.current;
    if (event.defaultPrevented || key == null || !list) {
      return;
    }
    const items = Array.from(list.querySelectorAll<HTMLButtonElement>(`.${ITEM_CLASS}:not(:disabled)`));
    if (items.length === 0) {
      return;
    }
    const current = items.indexOf(document.activeElement as HTMLButtonElement);
    let index: number;
    if (key === 'first') {
      index = 0;
    } else if (key === 'last') {
      index = items.length - 1;
    } else {
      index = current === -1 ? 0 : (current + key + items.length) % items.length;
    }
    event.preventDefault();
    const next = items[index];
    next.focus();
    const nextValue = next.dataset.value;
    if (nextValue != null && nextValue !== value) {
      onValueChange(nextValue as T);
    }
  };

  return (
    <SegmentedControlContext value={{ value, select: (next) => onValueChange(next as T) }}>
      <div
        {...props}
        ref={(node) => {
          rootRef.current = node;
          if (typeof ref === 'function') {
            return ref(node);
          }
          if (ref) {
            ref.current = node;
          }
        }}
        role="radiogroup"
        className={cn('ds-segmented-control', className)}
        onKeyDown={handleKeyDown}
      >
        <span ref={indicatorRef} className="ds-segmented-control__indicator" aria-hidden="true" />
        <div
          ref={(node) => {
            listRef.current = node;
          }}
          className="ds-segmented-control__list"
        >
          {children}
        </div>
        <span ref={lensRef} className="ds-segmented-control__lens" aria-hidden="true">
          <span className="ds-segmented-control__lens-glass">
            <span ref={lensGlassRef} className="ds-segmented-control__lens-refract">
              <span ref={lensContentRef} className="ds-segmented-control__lens-content" inert />
            </span>
          </span>
        </span>
        <GlassLensFilter id={filterId} filterRef={filterRef} className="ds-segmented-control__filters" />
      </div>
    </SegmentedControlContext>
  );
}

/**
 * Picks one of a few options in place, such as a view or a kind. The track is opaque (it sits in
 * content and inside dialogs, which are glass already); when the selection changes, a clear glass
 * lens lifts and carries it to the new item, like TabBar.
 */
export const SegmentedControl = Object.assign(SegmentedControlRoot, { Item: SegmentedControlItem });
