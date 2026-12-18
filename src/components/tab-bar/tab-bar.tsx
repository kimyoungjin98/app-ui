import {
  cloneElement,
  type ComponentPropsWithRef,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from 'react';
import { cn } from '../../utils/cn';
import { GlassLensFilter, useGlassLens } from '../glass-lens/use-glass-lens';

export type TabBarProps = Omit<ComponentPropsWithRef<'nav'>, 'aria-label'> & {
  /** Names the navigation landmark. Pass a translated string. */
  'aria-label': string;
  /** `fixed` floats the bar at the bottom of the viewport; `static` leaves placement to the host. */
  position?: 'fixed' | 'static';
  /** Maximum width of the floating pill. Defaults to 480px. */
  maxWidth?: number | string;
  /** Extra classes for the glass pill (the nav itself takes `className`). */
  barClassName?: string;
  /**
   * `visible` (default): icon over a small label.
   * `hidden`: icons only, larger and on a deeper lens. Labels stay as the accessible name
   * (visually hidden), so use it only when every icon is unmistakable.
   */
  labelVisibility?: 'visible' | 'hidden';
  children: ReactNode;
};

export type TabBarItemProps = Omit<ComponentPropsWithRef<'a'>, 'children'> & {
  icon: ReactNode;
  /** Shown instead of `icon` while the item is active, such as a filled version of it. */
  activeIcon?: ReactNode;
  /** Label, and the item's accessible name. Pass a translated string. */
  label: ReactNode;
  active?: boolean;
  /**
   * Element to render instead of `<a>`, such as a router link: `render={<Link href="/today" />}`.
   * Item props, class names and the icon/label content are merged into it.
   */
  render?: ReactElement<{ className?: string; children?: ReactNode }>;
};

export function TabBarItem({
  icon,
  activeIcon,
  label,
  active = false,
  render,
  className,
  'aria-current': ariaCurrent,
  ...props
}: TabBarItemProps) {
  const content = (
    <>
      {/* Both icons stay in the DOM: the lens shows every icon it passes in its active form. */}
      <span className="ds-tab-bar__icon" data-icon={activeIcon != null ? 'idle' : undefined} aria-hidden="true">
        {icon}
      </span>
      {activeIcon != null && (
        <span className="ds-tab-bar__icon" data-icon="active" aria-hidden="true">
          {activeIcon}
        </span>
      )}
      <span className="ds-tab-bar__label">{label}</span>
    </>
  );
  const itemProps = {
    ...props,
    'aria-current': active ? (ariaCurrent ?? 'page') : undefined,
    'data-active': active ? '' : undefined,
  };

  return (
    <li className="ds-tab-bar__cell">
      {render ? (
        cloneElement(render, {
          ...itemProps,
          className: cn('ds-tab-bar__item', render.props.className, className),
          children: content,
        })
      ) : (
        <a {...itemProps} className={cn('ds-tab-bar__item', className)}>
          {content}
        </a>
      )}
    </li>
  );
}

function TabBarRoot({
  position = 'fixed',
  maxWidth,
  barClassName,
  labelVisibility = 'visible',
  className,
  style,
  children,
  ref,
  ...props
}: TabBarProps) {
  const {
    rootRef: navRef,
    listRef,
    indicatorRef,
    lensRef,
    lensGlassRef,
    lensContentRef,
    filterRef,
    filterId,
  } = useGlassLens('ds-tab-bar');

  const barStyle =
    maxWidth == null
      ? undefined
      : ({
          '--ds-tab-bar-max-width': typeof maxWidth === 'number' ? `${maxWidth}px` : maxWidth,
        } as CSSProperties);

  return (
    <nav
      {...props}
      ref={(node) => {
        navRef.current = node;
        if (typeof ref === 'function') {
          return ref(node);
        }
        if (ref) {
          ref.current = node;
        }
      }}
      data-position={position}
      data-label-visibility={labelVisibility}
      className={cn('ds-tab-bar', className)}
      style={{ ...barStyle, ...style }}
    >
      <div className={cn('ds-tab-bar__bar ds-glass', barClassName)}>
        <span ref={indicatorRef} className="ds-tab-bar__indicator" aria-hidden="true" />
        <ul
          ref={(node) => {
            listRef.current = node;
          }}
          className="ds-tab-bar__list"
        >
          {children}
        </ul>
        <span ref={lensRef} className="ds-tab-bar__lens" aria-hidden="true">
          <span className="ds-tab-bar__lens-glass">
            {/* Filtered as a full rectangle and clipped to the pill by -glass, so the rim stays smooth. */}
            <span ref={lensGlassRef} className="ds-tab-bar__lens-refract">
              <span ref={lensContentRef} className="ds-tab-bar__lens-content" inert />
            </span>
          </span>
        </span>
        <GlassLensFilter id={filterId} filterRef={filterRef} className="ds-tab-bar__filters" />
      </div>
    </nav>
  );
}

export const TabBar = Object.assign(TabBarRoot, { Item: TabBarItem });
