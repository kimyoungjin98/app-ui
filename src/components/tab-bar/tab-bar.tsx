import {
  cloneElement,
  useEffect,
  useLayoutEffect,
  useRef,
  type ComponentPropsWithRef,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from 'react';
import { cn } from '../../utils/cn';

// useLayoutEffect warns during server rendering; the indicator only needs it in the browser.
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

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

const ITEM_SELECTOR = '.ds-tab-bar__item';
const ACTIVE_SELECTOR = '.ds-tab-bar__item[data-active]';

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
      <span className="ds-tab-bar__icon" aria-hidden="true">
        {active && activeIcon != null ? activeIcon : icon}
      </span>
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
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  useIsomorphicLayoutEffect(() => {
    const nav = navRef.current;
    const list = listRef.current;
    const indicator = indicatorRef.current;
    if (!nav || !list || !indicator) {
      return;
    }
    let frame = 0;

    const place = () => {
      const active = list.querySelector<HTMLElement>(ACTIVE_SELECTOR);
      // Not laid out yet (hidden by lg:hidden, display:none parent, jsdom): keep the CSS fallback.
      if (!active || active.offsetWidth === 0) {
        nav.removeAttribute('data-ready');
        nav.removeAttribute('data-animate');
        return;
      }
      indicator.style.width = `${active.offsetWidth}px`;
      indicator.style.transform = `translateX(${active.offsetLeft}px)`;
      if (!nav.hasAttribute('data-ready')) {
        // First placement jumps into place; transitions start on the next frame.
        nav.setAttribute('data-ready', '');
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => nav.setAttribute('data-animate', ''));
      }
    };

    place();

    // Items can switch aria-current without re-rendering TabBar (e.g. a child reading the router).
    const mutations = new MutationObserver(place);
    mutations.observe(list, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['data-active'],
    });

    let resizes: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      resizes = new ResizeObserver(place);
      resizes.observe(list);
      list.querySelectorAll(ITEM_SELECTOR).forEach((item) => resizes?.observe(item));
    }
    document.fonts?.ready.then(place).catch(() => {});

    return () => {
      cancelAnimationFrame(frame);
      mutations.disconnect();
      resizes?.disconnect();
      // The pending frame that would set data-animate is cancelled above, so forget the first placement too.
      // Otherwise a re-run (React StrictMode mounts effects twice) sees data-ready and never turns animation on.
      nav.removeAttribute('data-ready');
      nav.removeAttribute('data-animate');
    };
  }, []);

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
        <ul ref={listRef} className="ds-tab-bar__list">
          {children}
        </ul>
      </div>
    </nav>
  );
}

export const TabBar = Object.assign(TabBarRoot, { Item: TabBarItem });
