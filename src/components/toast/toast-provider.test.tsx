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

function GlassTrigger() {
  const { notify } = useToast();
  return (
    <>
      <button onClick={() => notify('기본 알림')}>기본</button>
      <button onClick={() => notify('글래스 알림', { glass: true })}>글래스</button>
      <button onClick={() => notify('단색 알림', { glass: false })}>단색</button>
    </>
  );
}

function toastOf(text: string) {
  return screen.getByText(text).closest('[data-position]');
}

test('notify can turn glass on per toast without changing the default', async () => {
  render(
    <ThemeProvider>
      <ToastProvider>
        <GlassTrigger />
      </ToastProvider>
    </ThemeProvider>,
  );
  await userEvent.click(screen.getByText('기본'));
  expect(toastOf('기본 알림')).not.toHaveAttribute('data-glass');
  await userEvent.click(screen.getByText('글래스'));
  expect(toastOf('글래스 알림')).toHaveAttribute('data-glass');
});

test('ToastProvider glass sets the default and notify can opt out', async () => {
  render(
    <ThemeProvider>
      <ToastProvider glass>
        <GlassTrigger />
      </ToastProvider>
    </ThemeProvider>,
  );
  await userEvent.click(screen.getByText('기본'));
  expect(toastOf('기본 알림')).toHaveAttribute('data-glass');
  await userEvent.click(screen.getByText('단색'));
  expect(toastOf('단색 알림')).not.toHaveAttribute('data-glass');
});
