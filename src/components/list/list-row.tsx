import {
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  type ComponentPropsWithRef,
  type MouseEventHandler,
  type ReactNode,
  type Ref,
} from 'react';
import { cn } from '../../utils/cn';
import { Chevron } from '../controls/text-controls';
import { ListRowTexts } from './list-row-texts';
import { ListRowLoader } from './list-row-loader';

export type ListRowRef = HTMLElement & {
  shine: (duration?: number) => void;
  blink: (duration?: number) => void;
};
type RowOptions = {
  border?: 'indented' | 'none';
  disabled?: boolean;
  disabledStyle?: 'type1' | 'type2';
  verticalPadding?: 'small' | 'medium' | 'large' | 'xlarge';
  horizontalPadding?: 'small' | 'medium';
  leftAlignment?: 'top' | 'center';
  rightAlignment?: 'top' | 'center';
  withArrow?: boolean;
  withTouchEffect?: boolean;
};
type LegacyContent = {
  title: string;
  description?: string;
  leading?: ReactNode;
  trailing?: ReactNode;
  contents?: never;
  left?: never;
  right?: never;
};
type NativeRow = Omit<ComponentPropsWithRef<'div'>, 'title' | 'children' | 'onClick' | 'ref'>;
type SlotRowProps = NativeRow &
  RowOptions & {
    contents: ReactNode;
    left?: ReactNode;
    right?: ReactNode;
    title?: never;
    description?: never;
    leading?: never;
    trailing?: never;
    onClick?: MouseEventHandler<HTMLButtonElement>;
    ref?: Ref<ListRowRef> | Ref<HTMLDivElement>;
  };
type LegacyRowProps = RowOptions &
  LegacyContent &
  (
    | (Omit<ComponentPropsWithRef<'button'>, 'title' | 'children'> & {
        onClick: MouseEventHandler<HTMLButtonElement>;
      })
    | (NativeRow & { onClick?: never; ref?: Ref<ListRowRef> | Ref<HTMLDivElement> })
  );
export type ListRowProps = SlotRowProps | LegacyRowProps;
export const rowVerticalPadding = {
  small: 'ds:py-2',
  medium: 'ds:py-3',
  large: 'ds:py-4',
  xlarge: 'ds:py-6',
} as const;

function ListRowRoot({
  title,
  description,
  leading,
  trailing,
  contents,
  left,
  right,
  border,
  disabled = false,
  disabledStyle = 'type1',
  verticalPadding = 'medium',
  horizontalPadding = 'medium',
  leftAlignment = 'center',
  rightAlignment = 'center',
  withArrow,
  withTouchEffect,
  onClick,
  ref,
  className,
  ...props
}: ListRowProps) {
  const legacy = title !== undefined;
  const elementRef = useRef<HTMLDivElement | HTMLButtonElement>(null);
  const animationRef = useRef<Animation | null>(null);
  const contentsId = useId();
  useEffect(() => () => animationRef.current?.cancel(), []);
  useEffect(() => {
    if (!disabled || !elementRef.current) return;
    const controls = Array.from(
      elementRef.current.querySelectorAll<HTMLElement>(
        'button, a, input, select, textarea, [tabindex], [role="button"]',
      ),
    );
    const original = controls.map((control) => control.hasAttribute('inert'));
    controls.forEach((control) => control.setAttribute('inert', ''));
    return () =>
      controls.forEach((control, index) => {
        if (!original[index]) control.removeAttribute('inert');
      });
  }, [disabled, left, contents, right, leading, trailing]);
  useImperativeHandle(
    ref as Ref<ListRowRef>,
    () => {
      const element = elementRef.current!;
      const animate = (kind: 'shine' | 'blink', duration = 1.5) => {
        animationRef.current?.cancel();
        if (!element.animate || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
          return;
        const seconds = Number.isFinite(duration) && duration > 0 ? duration : 1.5;
        const frames =
          kind === 'blink'
            ? [
                { backgroundColor: 'transparent' },
                { backgroundColor: 'var(--ds-primary-soft)' },
                { backgroundColor: 'transparent' },
              ]
            : [{ backgroundPosition: '200% 0' }, { backgroundPosition: '-200% 0' }];
        animationRef.current = element.animate(frames, {
          duration: seconds * 1000,
          easing: 'ease-in-out',
          ...(kind === 'shine' ? { pseudoElement: '::after' } : {}),
        });
      };
      return Object.assign(element, {
        shine: (duration?: number) => animate('shine', duration),
        blink: (duration?: number) => animate('blink', duration),
      });
    },
    [legacy, onClick],
  );
  const resolvedLeft = legacy ? leading : left;
  const resolvedRight = legacy ? trailing : right;
  const arrow = withArrow ?? (legacy && !!onClick);
  const touch = withTouchEffect ?? !!onClick;
  const indented = (border ?? (legacy ? 'none' : 'indented')) === 'indented';
  const classes = cn(
    'ds-list-row ds:relative ds:isolate ds:flex ds:w-full ds:items-center ds:gap-3 ds:border-0 ds:bg-transparent ds:text-content ds:text-left',
    legacy
      ? 'ds:min-h-16 ds:rounded-md ds:px-3'
      : horizontalPadding === 'small'
        ? 'ds:px-5'
        : 'ds:px-6',
    rowVerticalPadding[verticalPadding],
    indented &&
      'ds:before:absolute ds:before:top-0 ds:before:right-0 ds:before:left-6 ds:before:h-px ds:before:bg-border',
    touch && !disabled && 'ds:hover:bg-subtle ds:active:bg-subtle-pressed',
    disabled && (disabledStyle === 'type2' ? 'ds:opacity-45 ds:bg-subtle' : 'ds:opacity-45'),
    'ds:after:pointer-events-none ds:after:absolute ds:after:inset-0 ds:after:rounded-[inherit] ds:after:bg-[linear-gradient(110deg,transparent_35%,var(--ds-primary-soft)_50%,transparent_65%)] ds:after:bg-size-[200%_100%] ds:after:bg-position-[200%_0] ds:after:content-[""]',
    className,
  );
  const slotClasses =
    !legacy && onClick
      ? 'ds:relative ds:pointer-events-none ds:[&_button]:pointer-events-auto ds:[&_a]:pointer-events-auto ds:[&_input]:pointer-events-auto ds:[&_select]:pointer-events-auto ds:[&_textarea]:pointer-events-auto ds:[&_label]:pointer-events-auto ds:[&_[role=button]]:pointer-events-auto'
      : '';
  const content = (
    <>
      {resolvedLeft != null && (
        <span
          className={cn('ds:shrink-0', leftAlignment === 'top' && 'ds:self-start', slotClasses)}
        >
          {resolvedLeft}
        </span>
      )}
      <span id={contentsId} className={cn('ds:min-w-0 ds:flex-1 ds:break-words', slotClasses)}>
        {legacy ? (
          <>
            <span className="ds:block ds:text-body ds:font-medium ds:leading-6">{title}</span>
            {description != null && (
              <span className="ds:block ds:text-sm ds:leading-6 ds:text-muted">{description}</span>
            )}
          </>
        ) : (
          contents
        )}
      </span>
      {resolvedRight != null && (
        <span
          className={cn(
            'ds:min-w-0 ds:max-w-1/2 ds:shrink-0 ds:text-sm ds:text-muted',
            rightAlignment === 'top' && 'ds:self-start',
            slotClasses,
          )}
        >
          {resolvedRight}
        </span>
      )}
      {arrow && (
        <Chevron
          data-list-row-arrow=""
          className="ds:pointer-events-none ds:shrink-0 ds:text-muted"
        />
      )}
    </>
  );
  if (legacy && onClick) {
    const buttonProps = props as ComponentPropsWithRef<'button'>;
    return (
      <button
        {...buttonProps}
        ref={elementRef as Ref<HTMLButtonElement>}
        type={buttonProps.type ?? 'button'}
        disabled={disabled}
        onClick={onClick}
        className={classes}
      >
        {content}
      </button>
    );
  }
  const {
    'aria-label': label,
    'aria-labelledby': labelledBy,
    'aria-describedby': describedBy,
    tabIndex,
    onKeyDown,
    onKeyUp,
    ...divProps
  } = props as ComponentPropsWithRef<'div'>;
  return (
    <div
      {...divProps}
      ref={elementRef as Ref<HTMLDivElement>}
      className={classes}
      aria-disabled={disabled || undefined}
      aria-label={onClick ? undefined : label}
      aria-labelledby={onClick ? undefined : labelledBy}
      aria-describedby={onClick ? undefined : describedBy}
      tabIndex={onClick ? undefined : tabIndex}
      onKeyDown={onClick ? undefined : onKeyDown}
      onKeyUp={onClick ? undefined : onKeyUp}
      onClickCapture={(event) => {
        if (disabled) {
          event.preventDefault();
          event.stopPropagation();
        } else divProps.onClickCapture?.(event);
      }}
    >
      {onClick && (
        <button
          type="button"
          disabled={disabled}
          onClick={onClick}
          aria-label={label}
          aria-labelledby={labelledBy ?? (label ? undefined : contentsId)}
          aria-describedby={describedBy}
          tabIndex={tabIndex}
          onKeyDown={onKeyDown as ComponentPropsWithRef<'button'>['onKeyDown']}
          onKeyUp={onKeyUp as ComponentPropsWithRef<'button'>['onKeyUp']}
          className="ds:absolute ds:inset-0 ds:m-0 ds:w-full ds:rounded-[inherit] ds:border-0 ds:bg-transparent ds:p-0"
        />
      )}
      <span className="ds:contents">{content}</span>
    </div>
  );
}
export const ListRow = Object.assign(ListRowRoot, { Texts: ListRowTexts, Loader: ListRowLoader });
export type { ListRowTextsProps, ListRowTextType } from './list-row-texts.types';
export type { ListRowLoaderProps } from './list-row-loader';
