import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { useState } from 'react';
import { ThemeProvider } from '../../theme/theme-provider';
import { Toast } from './toast';

test('shows a top toast in the theme portal and closes it after three seconds', () => {
  vi.useFakeTimers();
  try {
    function Example() {
      const [open, setOpen] = useState(true);
      return (
        <ThemeProvider theme="dark">
          <Toast
            open={open}
            position="top"
            text="저장했어요"
            button={<Toast.Button>상단에서는 표시하지 않음</Toast.Button>}
            onClose={() => setOpen(false)}
          />
        </ThemeProvider>
      );
    }

    render(<Example />);
    const message = screen.getByText('저장했어요');
    expect(message.closest('[data-position="top"]')).toBeInTheDocument();
    expect(message.closest('[data-ds-root]')).toHaveAttribute('data-theme', 'dark');
    expect(message.closest('[aria-live]')).toHaveAttribute('aria-live', 'polite');
    expect(
      screen.queryByRole('button', { name: '상단에서는 표시하지 않음' }),
    ).not.toBeInTheDocument();

    act(() => vi.advanceTimersByTime(3000));
    expect(screen.queryByText('저장했어요')).not.toBeInTheDocument();
  } finally {
    vi.useRealTimers();
  }
});

test('shows a bottom action toast for five seconds and runs its button', () => {
  vi.useFakeTimers();
  try {
    const action = vi.fn();
    const onClose = vi.fn();
    render(
      <ThemeProvider>
        <Toast
          open
          position="bottom"
          text="결제에 실패했어요"
          leftAddon={<span data-testid="warning">!</span>}
          button={<Toast.Button onClick={action}>다시 시도</Toast.Button>}
          higherThanCTA
          aria-live="assertive"
          onClose={onClose}
        />
      </ThemeProvider>,
    );

    const message = screen.getByText('결제에 실패했어요');
    const toast = message.closest('[data-position="bottom"]');
    expect(toast).toHaveAttribute('data-higher-than-cta');
    expect(toast).toHaveAttribute('aria-live', 'assertive');
    expect(within(toast as HTMLElement).getByTestId('warning')).toBeInTheDocument();
    fireEvent.click(within(toast as HTMLElement).getByRole('button', { name: '다시 시도' }));
    expect(action).toHaveBeenCalledOnce();

    act(() => vi.advanceTimersByTime(4999));
    expect(onClose).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(onClose).toHaveBeenCalledOnce();
  } finally {
    vi.useRealTimers();
  }
});

test('reports an externally closed toast and its completed exit', () => {
  vi.useFakeTimers();
  try {
    const onClose = vi.fn();
    const onExited = vi.fn();
    const { rerender } = render(
      <ThemeProvider>
        <Toast open position="bottom" text="알림" onClose={onClose} onExited={onExited} />
      </ThemeProvider>,
    );
    rerender(
      <ThemeProvider>
        <Toast open={false} position="bottom" text="알림" onClose={onClose} onExited={onExited} />
      </ThemeProvider>,
    );
    expect(onClose).toHaveBeenCalledOnce();
    expect(onExited).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(160));
    expect(onExited).toHaveBeenCalledOnce();
  } finally {
    vi.useRealTimers();
  }
});

test('waits for the configured exit duration before onExited', () => {
  vi.useFakeTimers();
  try {
    const onExited = vi.fn();
    const { rerender } = render(
      <ThemeProvider style={{ '--ds-duration': '500ms' }}>
        <Toast open position="bottom" text="알림" onExited={onExited} />
      </ThemeProvider>,
    );
    rerender(
      <ThemeProvider style={{ '--ds-duration': '500ms' }}>
        <Toast open={false} position="bottom" text="알림" onExited={onExited} />
      </ThemeProvider>,
    );
    act(() => vi.advanceTimersByTime(499));
    expect(onExited).not.toHaveBeenCalled();
    act(() => vi.advanceTimersByTime(1));
    expect(onExited).toHaveBeenCalledOnce();
  } finally {
    vi.useRealTimers();
  }
});

test('closes immediately when the toast is clicked, but not when its button is clicked', () => {
  vi.useFakeTimers();
  try {
    const action = vi.fn();
    function Example() {
      const [open, setOpen] = useState(true);
      return (
        <ThemeProvider>
          <Toast
            open={open}
            position="bottom"
            text="할 일을 추가했어요"
            button={<Toast.Button onClick={action}>되돌리기</Toast.Button>}
            onClose={() => setOpen(false)}
          />
        </ThemeProvider>
      );
    }

    render(<Example />);
    fireEvent.click(screen.getByRole('button', { name: '되돌리기' }));
    expect(action).toHaveBeenCalledOnce();
    expect(screen.getByText('할 일을 추가했어요')).toBeInTheDocument();

    fireEvent.click(screen.getByText('할 일을 추가했어요'));
    act(() => vi.advanceTimersByTime(160));
    expect(screen.queryByText('할 일을 추가했어요')).not.toBeInTheDocument();
  } finally {
    vi.useRealTimers();
  }
});

test('uses the solid toast surface by default and the glass surface when glass is set', () => {
  const { rerender } = render(
    <ThemeProvider>
      <Toast open position="bottom" text="알림" />
    </ThemeProvider>,
  );
  const solid = screen.getByText('알림').closest('[data-position="bottom"]');
  expect(solid).toHaveClass('ds:bg-toast');
  expect(solid).not.toHaveClass('ds-glass');
  expect(solid).not.toHaveAttribute('data-glass');

  rerender(
    <ThemeProvider>
      <Toast open position="bottom" text="알림" glass />
    </ThemeProvider>,
  );
  const glass = screen.getByText('알림').closest('[data-position="bottom"]');
  expect(glass).toHaveClass('ds-glass', 'ds-toast--glass');
  expect(glass).not.toHaveClass('ds:bg-toast');
  expect(glass).toHaveAttribute('data-glass');
});
