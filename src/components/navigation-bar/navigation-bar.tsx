import { useEffect, useState, type ComponentPropsWithRef, type ReactNode } from 'react';
import { cn } from '../../utils/cn';

export type NavigationBarProps = Omit<ComponentPropsWithRef<'header'>, 'title' | 'children'> & {
  /**
   * `bar`: one floating glass pill holding everything.
   * `floating`: no bar; pass glass controls (e.g. `IconButton variant="glass"`) and the top edge
   * fades in behind them once the page scrolls.
   */
  variant?: 'bar' | 'floating';
  /** `sticky` (default) and `fixed` pin to the top; `static` leaves placement to the host. */
  position?: 'sticky' | 'fixed' | 'static';
  /** Left of the title: back button, brand mark. */
  leading?: ReactNode;
  /** Title or brand text. Pass a translated string or your own heading element. */
  title?: ReactNode;
  /** Right-side actions. */
  trailing?: ReactNode;
  /** Whether content has scrolled under the bar. Omit to follow window scroll. */
  scrolled?: boolean;
};

function useWindowScrolled(enabled: boolean) {
  // Starts false so the server render and the first client render match.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    if (!enabled) {
      return;
    }
    const update = () => setScrolled(window.scrollY > 0);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [enabled]);
  return scrolled;
}

export function NavigationBar({
  variant = 'bar',
  position = 'sticky',
  leading,
  title,
  trailing,
  scrolled,
  className,
  ...props
}: NavigationBarProps) {
  const windowScrolled = useWindowScrolled(scrolled === undefined);
  const isScrolled = scrolled ?? windowScrolled;

  return (
    <header
      {...props}
      data-variant={variant}
      data-position={position}
      data-scrolled={isScrolled ? '' : undefined}
      className={cn('ds-navigation-bar', className)}
    >
      <div className={cn('ds-navigation-bar__bar', variant === 'bar' && 'ds-glass')}>
        {leading != null && <div className="ds-navigation-bar__leading">{leading}</div>}
        <div className="ds-navigation-bar__title">{title}</div>
        {trailing != null && <div className="ds-navigation-bar__trailing">{trailing}</div>}
      </div>
    </header>
  );
}
