import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './button';
test('does not submit a form by default and blocks loading clicks', async () => {
  const submit = vi.fn((e) => e.preventDefault());
  const click = vi.fn();
  const ref = createRef<HTMLButtonElement>();
  const { rerender } = render(
    <form onSubmit={submit}>
      <Button ref={ref} onClick={click}>
        저장
      </Button>
    </form>,
  );
  await userEvent.click(screen.getByRole('button', { name: '저장' }));
  expect(click).toHaveBeenCalledTimes(1);
  expect(submit).not.toHaveBeenCalled();
  expect(ref.current).toBe(screen.getByRole('button'));
  rerender(
    <Button loading onClick={click}>
      저장
    </Button>,
  );
  await userEvent.click(screen.getByRole('button', { name: '저장' }));
  expect(click).toHaveBeenCalledTimes(1);
  expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
});
test('supports explicit submit and disabled state', async () => {
  const submit = vi.fn((e) => e.preventDefault());
  const { rerender } = render(
    <form onSubmit={submit}>
      <Button type="submit">제출</Button>
    </form>,
  );
  await userEvent.click(screen.getByRole('button'));
  expect(submit).toHaveBeenCalledTimes(1);
  rerender(
    <form onSubmit={submit}>
      <Button type="submit" disabled>
        제출
      </Button>
    </form>,
  );
  await userEvent.click(screen.getByRole('button'));
  expect(submit).toHaveBeenCalledTimes(1);
});
