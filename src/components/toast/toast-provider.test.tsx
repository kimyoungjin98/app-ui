import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '../../theme/theme-provider';
import { ToastProvider, useToast } from './toast-provider';
function Trigger() {
  const { notify } = useToast();
  return (
    <>
      <button onClick={() => notify('저장했어요', { tone: 'success' })}>저장</button>
      <button onClick={() => notify('저장 실패', { tone: 'error' })}>실패</button>
    </>
  );
}
test('queues notifications, preserves the theme and allows dismissing each message', async () => {
  const { unmount } = render(
    <ThemeProvider theme="dark">
      <ToastProvider>
        <Trigger />
      </ToastProvider>
    </ThemeProvider>,
  );
  await userEvent.click(screen.getByText('저장'));
  await userEvent.click(screen.getByText('실패'));
  const viewport = screen.getByRole('region', { name: /알림/ });
  expect(within(viewport).getByText('저장했어요')).toBeVisible();
  expect(within(viewport).getByText('저장 실패')).toBeVisible();
  expect(viewport.closest('[data-theme]')).toHaveAttribute('data-theme', 'dark');
  expect(document.querySelector('[aria-live="polite"]')).toBeTruthy();
  expect(document.querySelector('[aria-live="assertive"]')).toBeTruthy();
  await userEvent.click(within(viewport).getAllByRole('button', { name: '알림 닫기' })[0]);
  expect(within(viewport).queryByText('저장했어요')).not.toBeInTheDocument();
  unmount();
  expect(screen.queryByRole('region', { name: /알림/ })).not.toBeInTheDocument();
});
