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
