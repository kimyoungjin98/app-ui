import { useEffect, useMemo, useState, type ComponentPropsWithoutRef, type CSSProperties } from 'react';
import { ThemeContext } from './theme-context';
import { prefersLiteGlass } from '../utils/glass-quality';
export type ThemeStyle = CSSProperties & { [key: `--ds-${string}`]: string | number };
export type ThemeProviderProps = Omit<ComponentPropsWithoutRef<'div'>, 'style'> & {
  theme?: 'light' | 'dark';
  style?: ThemeStyle;
};
export function ThemeProvider({ theme = 'light', children, ...props }: ThemeProviderProps) {
  const [portal, setPortal] = useState<HTMLDivElement | null>(null);
  const context = useMemo(() => ({ portal }), [portal]);
  // Decided after mount so the server render and the first client render match.
  const [liteGlass, setLiteGlass] = useState(false);
  useEffect(() => {
    setLiteGlass(prefersLiteGlass());
  }, []);
  return (
    <ThemeContext.Provider value={context}>
      <div {...props} data-ds-root="" data-theme={theme} data-glass={liteGlass ? 'lite' : undefined}>
        {children}
        <div ref={setPortal} data-ds-portal="" />
      </div>
    </ThemeContext.Provider>
  );
}
