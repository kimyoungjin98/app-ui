import { render, screen } from '@testing-library/react';
import { ThemeProvider } from './theme-provider';
test('keeps sibling themes isolated', () => {
  render(
    <>
      <ThemeProvider theme="light">
        <span>낮</span>
      </ThemeProvider>
      <ThemeProvider theme="dark">
        <span>밤</span>
      </ThemeProvider>
    </>,
  );
  expect(screen.getByText('낮').closest('[data-theme]')).toHaveAttribute('data-theme', 'light');
  expect(screen.getByText('밤').closest('[data-theme]')).toHaveAttribute('data-theme', 'dark');
});

test('turns on lite glass only on devices reporting 4GB of memory or less', () => {
  const memory = Object.getOwnPropertyDescriptor(Navigator.prototype, 'deviceMemory');
  const setMemory = (value: number | undefined) =>
    Object.defineProperty(navigator, 'deviceMemory', { value, configurable: true });

  setMemory(4);
  const { unmount } = render(
    <ThemeProvider>
      <span>저사양</span>
    </ThemeProvider>,
  );
  expect(screen.getByText('저사양').closest('[data-ds-root]')).toHaveAttribute('data-glass', 'lite');
  unmount();

  setMemory(8);
  const second = render(
    <ThemeProvider>
      <span>고사양</span>
    </ThemeProvider>,
  );
  expect(screen.getByText('고사양').closest('[data-ds-root]')).not.toHaveAttribute('data-glass');
  second.unmount();

  // Safari does not expose deviceMemory: always full glass.
  setMemory(undefined);
  render(
    <ThemeProvider>
      <span>사파리</span>
    </ThemeProvider>,
  );
  expect(screen.getByText('사파리').closest('[data-ds-root]')).not.toHaveAttribute('data-glass');

  delete (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  if (memory) {
    Object.defineProperty(Navigator.prototype, 'deviceMemory', memory);
  }
});
