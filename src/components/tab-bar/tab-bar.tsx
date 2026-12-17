import {
  cloneElement,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  type ComponentPropsWithRef,
  type CSSProperties,
  type ReactElement,
  type ReactNode,
} from 'react';
import { cn } from '../../utils/cn';
import { prefersLiteGlass } from '../../utils/glass-quality';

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

type UADataNavigator = Navigator & { userAgentData?: { brands?: { brand: string }[] } };

// The lens bends its content with feImage + feDisplacementMap. Only Chromium is verified to render
// that inside a CSS filter, so other engines keep the lens without the bend.
function supportsLensRefraction() {
  if (prefersLiteGlass()) {
    return false;
  }
  const brands = (navigator as UADataNavigator).userAgentData?.brands ?? [];
  return brands.some(({ brand }) => brand === 'Chromium');
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max);

const BEZEL = 14;

/**
 * Displacement map for the lifted lens: neutral in the middle, and inside the bezel each pixel
 * points back toward the center (R = x, G = y), more steeply the closer it is to the edge. The rim
 * then shows content squeezed in from further inside, like the edge of a drop of water.
 */
function lensMap(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext('2d');
  if (!context) {
    return null;
  }
  const image = context.createImageData(width, height);
  const radius = height / 2;
  for (let y = 0; y < height; y += 1) {
    for (let x = 0; x < width; x += 1) {
      // Nearest point on the pill's center line, then the outward normal from it.
      const cx = clamp(x + 0.5, radius, width - radius);
      const dx = x + 0.5 - cx;
      const dy = y + 0.5 - radius;
      const distance = Math.hypot(dx, dy);
      const depth = radius - distance;
      let nx = 0;
      let ny = 0;
      if (depth >= 0 && depth < BEZEL && distance > 0) {
        const t = 1 - depth / BEZEL;
        const strength = t * t;
        nx = (-dx / distance) * strength;
        ny = (-dy / distance) * strength;
      }
      const i = (y * width + x) * 4;
      image.data[i] = Math.round(128 + nx * 127);
      image.data[i + 1] = Math.round(128 + ny * 127);
      image.data[i + 2] = 128;
      image.data[i + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

/**
 * `element`'s left edge inside `container`, ignoring transforms.
 * While the lens moves the list has `will-change: transform`, which makes it the items' offsetParent,
 * so a plain `offsetLeft` would then be measured from the list (4px short) instead of the bar.
 */
function leftIn(element: HTMLElement, container: HTMLElement) {
  let left = 0;
  let node: HTMLElement | null = element;
  while (node && node !== container) {
    left += node.offsetLeft;
    node = node.offsetParent as HTMLElement | null;
  }
  return left;
}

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
  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const lensRef = useRef<HTMLSpanElement>(null);
  const lensGlassRef = useRef<HTMLSpanElement>(null);
  const lensContentRef = useRef<HTMLSpanElement>(null);
  const filterRef = useRef<SVGFilterElement>(null);
  // useId returns characters that url(#…) would need escaped.
  const filterId = `ds-tab-bar-lens-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;

  useIsomorphicLayoutEffect(() => {
    const nav = navRef.current;
    const list = listRef.current;
    const indicator = indicatorRef.current;
    const lens = lensRef.current;
    const lensGlass = lensGlassRef.current;
    const lensContent = lensContentRef.current;
    const filter = filterRef.current;
    // The glass pill: the indicator and lens are positioned inside it.
    const bar = list?.parentElement;
    if (!nav || !list || !bar || !indicator || !lens || !lensGlass || !lensContent || !filter) {
      return;
    }
    let frame = 0;
    let placed: HTMLElement | null = null;

    /*
     * Switching tabs lifts a clear glass lens above the items and carries it to the new tab. The
     * lens (.ds-tab-bar__lens) holds a copy of the items, shifted so the copy lines up with the real
     * ones and slightly magnified; the real items are masked out under it, so the bar's own glass
     * shows through. Two springs drive it: one for the position, one for the lift. The lens
     * stretches with its speed and the lift spring overshoots on the way down, so it lands with a
     * small wobble instead of a hard stop.
     */
    const refracts = supportsLensRefraction();
    const mapImage = filter.querySelector('feImage');
    let mapSize = '';
    let motion = 0;
    let last = 0;
    let since = 0;
    let x = 0;
    let velocity = 0;
    let lift = 0;
    let liftVelocity = 0;
    let target = 0;
    // Measured once when the lens lifts. They do not change while it moves, and reading them inside
    // draw(), right after writing styles, would force a style recalculation every frame.
    let box = { width: 0, height: 0, top: 0, listLeft: 0, listTop: 0 };
    // Last mask hole written, so the real items are repainted only when the hole moves visibly.
    let hole = '';

    const draw = () => {
      const stretch = Math.min(Math.abs(velocity) / 10000, 0.08);
      const size = 1 + 0.24 * lift;
      const sx = size * (1 + stretch);
      const sy = size * (1 - stretch * 0.45);
      const scale = `${sx} ${sy}`;
      const shown = clamp(lift / 0.15, 0, 1);
      const { width, height, top, listLeft, listTop } = box;
      const dx = listLeft - x;
      const dy = listTop - top;
      lens.style.translate = `${x}px 0`;
      lens.style.scale = scale;
      lens.style.setProperty('--ds-tab-bar-lens-shown', String(shown));
      // The glass grows more than what it shows: icons end up about 1.12x, not 1.24x.
      const zoom = 1 + 0.12 * lift;
      lensContent.style.translate = `${dx}px ${dy}px`;
      lensContent.style.transformOrigin = `${width / 2 - dx}px ${height / 2 - dy}px`;
      lensContent.style.scale = `${zoom / sx} ${zoom / sy}`;
      // Cut the real items out where the lens is (its bounding box, in the list's coordinates),
      // rounded to half a pixel: changing the mask repaints the whole list.
      const half = (value: number) => Math.round(value * 2) / 2;
      const holeX = half(x + width / 2 - (width * sx) / 2 - listLeft);
      const holeY = half(top + height / 2 - (height * sy) / 2 - listTop);
      const holeWidth = half(width * sx);
      const holeHeight = half(height * sy);
      const next = `${holeX} ${holeY} ${holeWidth} ${holeHeight}`;
      if (next !== hole) {
        hole = next;
        list.style.setProperty('--ds-tab-bar-hole-x', `${holeX}px`);
        list.style.setProperty('--ds-tab-bar-hole-y', `${holeY}px`);
        list.style.setProperty('--ds-tab-bar-hole-width', `${holeWidth}px`);
        list.style.setProperty('--ds-tab-bar-hole-height', `${holeHeight}px`);
      }
      // The flat indicator waits at the new tab; it takes over (and keeps the wobble) as the lens lands.
      indicator.style.opacity = String(1 - shown);
      indicator.style.scale = scale;
    };

    const rest = () => {
      cancelAnimationFrame(motion);
      motion = 0;
      velocity = 0;
      lift = 0;
      liftVelocity = 0;
      nav.removeAttribute('data-moving');
      lensContent.replaceChildren();
      lens.style.scale = '';
      lens.style.removeProperty('--ds-tab-bar-lens-shown');
      indicator.style.opacity = '';
      indicator.style.scale = '';
    };

    const step = (now: number) => {
      const elapsed = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      since += elapsed;
      // Starts coming down just before it arrives, so the magnified look lasts about 0.35s.
      const arriving = Math.abs(target - x) < 5;
      // Stay up for a moment even on a short hop, so the lift always reads.
      const liftTarget = arriving && since > 0.2 ? 0 : 1;
      const steps = Math.max(1, Math.ceil(elapsed / (1 / 240)));
      const dt = elapsed / steps;
      for (let i = 0; i < steps; i += 1) {
        velocity += ((target - x) * 340 - velocity * 29) * dt;
        x += velocity * dt;
        // Rises fast, comes down softer and under-damped: that overshoot is the landing wobble.
        const [stiffness, damping] = liftTarget === 1 ? [900, 46] : [400, 24];
        liftVelocity += ((liftTarget - lift) * stiffness - liftVelocity * damping) * dt;
        lift += liftVelocity * dt;
      }
      const settled = Math.abs(target - x) < 0.5 && Math.abs(velocity) < 20;
      if (liftTarget === 0 && settled && Math.abs(lift) < 0.003 && Math.abs(liftVelocity) < 0.03) {
        x = target;
        rest();
        lens.style.translate = `${x}px 0`;
        return;
      }
      draw();
      motion = requestAnimationFrame(step);
    };

    const start = () => {
      const copy = list.cloneNode(true) as HTMLElement;
      copy.removeAttribute('id');
      copy.querySelectorAll('[id]').forEach((node) => node.removeAttribute('id'));
      lensContent.replaceChildren(copy);
      lensContent.style.width = `${list.offsetWidth}px`;

      const width = lens.offsetWidth;
      const height = lens.offsetHeight;
      box = { width, height, top: lens.offsetTop, listLeft: list.offsetLeft, listTop: list.offsetTop };
      hole = '';
      if (refracts && width > 0 && height > 0 && mapSize !== `${width}x${height}`) {
        const map = lensMap(width, height);
        if (map && mapImage) {
          mapImage.setAttribute('href', map);
          mapImage.setAttribute('width', String(width));
          mapImage.setAttribute('height', String(height));
          lensGlass.style.filter = `url(#${filterId})`;
          mapSize = `${width}x${height}`;
        }
      }

      nav.setAttribute('data-moving', '');
      since = 0;
      if (!motion) {
        last = performance.now();
        motion = requestAnimationFrame(step);
      }
      draw();
    };

    const place = () => {
      const active = list.querySelector<HTMLElement>(ACTIVE_SELECTOR);
      // Not laid out yet (hidden by lg:hidden, display:none parent, jsdom): keep the CSS fallback.
      if (!active || active.offsetWidth === 0) {
        nav.removeAttribute('data-ready');
        nav.removeAttribute('data-animate');
        placed = null;
        rest();
        return;
      }
      // `translate`, not `transform`: the scale property applies after transform and would scale the
      // offset too, pushing the lens sideways while it swells.
      const activeLeft = leftIn(active, bar);
      const width = `${active.offsetWidth}px`;
      indicator.style.width = width;
      indicator.style.translate = `${activeLeft}px 0`;
      lens.style.width = width;
      target = activeLeft;

      const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
      // Only a different tab lifts the lens; resizes and font loads just move it.
      if (placed && placed !== active && nav.hasAttribute('data-animate') && !reduced) {
        start();
      } else if (!motion) {
        x = target;
        lens.style.translate = `${x}px 0`;
      }
      placed = active;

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
      rest();
      mutations.disconnect();
      resizes?.disconnect();
      // The pending frame that would set data-animate is cancelled above, so forget the first placement too.
      // Otherwise a re-run (React StrictMode mounts effects twice) sees data-ready and never turns animation on.
      nav.removeAttribute('data-ready');
      nav.removeAttribute('data-animate');
    };
  }, [filterId]);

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
        <span ref={lensRef} className="ds-tab-bar__lens" aria-hidden="true">
          <span className="ds-tab-bar__lens-glass">
            {/* Filtered as a full rectangle and clipped to the pill by -glass, so the rim stays smooth. */}
            <span ref={lensGlassRef} className="ds-tab-bar__lens-refract">
              <span ref={lensContentRef} className="ds-tab-bar__lens-content" inert />
            </span>
          </span>
        </span>
        {/*
          Bends the rim of the lens. Red, green and blue bend by slightly different amounts, which
          leaves the thin color fringe real glass has. The strengths are fixed: changing them every
          frame would make the filter re-render even when nothing under the lens moved. The map and its
          size are set once measured.
        */}
        <svg className="ds-tab-bar__filters" width="0" height="0" aria-hidden="true" focusable="false">
          <filter
            ref={filterRef}
            id={filterId}
            x="0"
            y="0"
            width="100%"
            height="100%"
            colorInterpolationFilters="sRGB"
          >
            <feImage x="0" y="0" preserveAspectRatio="none" result="map" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="16" xChannelSelector="R" yChannelSelector="G" result="r" />
            <feColorMatrix in="r" type="matrix" values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" result="red" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="19" xChannelSelector="R" yChannelSelector="G" result="g" />
            <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0" result="green" />
            <feDisplacementMap in="SourceGraphic" in2="map" scale="22" xChannelSelector="R" yChannelSelector="G" result="b" />
            <feColorMatrix in="b" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0" result="blue" />
            <feComposite in="red" in2="green" operator="arithmetic" k2="1" k3="1" result="rg" />
            <feComposite in="rg" in2="blue" operator="arithmetic" k2="1" k3="1" />
          </filter>
        </svg>
      </div>
    </nav>
  );
}

export const TabBar = Object.assign(TabBarRoot, { Item: TabBarItem });
