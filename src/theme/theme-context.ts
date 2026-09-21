import { createContext, useContext } from 'react';
export const ThemeContext = createContext<{ portal: HTMLDivElement | null } | null>(null);
export function useThemePortal() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('Dialog and ToastProvider require a ThemeProvider.');
  return context.portal;
}
