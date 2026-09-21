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
test('replaces repeated notifications with the latest message and preserves the theme', async () => {
  const { unmount } = render(
    <ThemeProvider theme="dark">
      <ToastProvider>
        <Trigger />
      </ToastProvider>
    </ThemeProvider>,
  );
  await userEvent.click(screen.getByText('저장'));
  await userEvent.click(screen.getByText('저장'));
  const viewport = screen.getByRole('region', { name: /알림/ });
  expect(within(viewport).getAllByText('저장했어요')).toHaveLength(1);
  await userEvent.click(screen.getByText('실패'));
  const latestViewport = screen.getByRole('region', { name: /알림/ });
  expect(within(latestViewport).queryByText('저장했어요')).not.toBeInTheDocument();
  expect(within(latestViewport).getByText('저장 실패')).toBeVisible();
  expect(latestViewport.closest('[data-theme]')).toHaveAttribute('data-theme', 'dark');
  expect(document.querySelector('[aria-live="assertive"]')).toBeTruthy();
  await userEvent.keyboard('{F8}{Escape}');
  expect(within(latestViewport).queryByText('저장 실패')).not.toBeInTheDocument();
  unmount();
  expect(screen.queryByRole('region', { name: /알림/ })).not.toBeInTheDocument();
});
