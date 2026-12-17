import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './button';

test.each([
  ['small', 'ds:h-8', 'ds:rounded-[8px]', 'ds:px-3', 'ds:text-[13px]'],
  ['medium', 'ds:h-[38px]', 'ds:rounded-[10px]', 'ds:px-3.5', 'ds:text-sm'],
  ['large', 'ds:h-12', 'ds:rounded-[14px]', 'ds:px-[18px]', 'ds:text-base'],
  ['xlarge', 'ds:h-14', 'ds:rounded-[16px]', 'ds:px-5', 'ds:text-[17px]'],
] as const)('uses TDS geometry for %s buttons', (size, height, radius, padding, fontSize) => {
  render(<Button size={size}>계속</Button>);

  expect(screen.getByRole('button', { name: '계속' })).toHaveClass(
    height,
    radius,
    padding,
    fontSize,
  );
});

test('full width keeps the selected size radius', () => {
  render(<Button display="full">계속</Button>);

  expect(screen.getByRole('button', { name: '계속' })).toHaveClass('ds:w-full', 'ds:rounded-[16px]');
  expect(screen.getByRole('button', { name: '계속' })).not.toHaveClass('ds:rounded-none');
});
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
test('renders an anchor with anchor props and blocks activation while disabled', async () => {
  const click = vi.fn();
  const ref = createRef<HTMLAnchorElement>();
  const { rerender } = render(
    <Button
      as="a"
      href="/next"
      ref={ref}
      onClick={(event) => {
        event.preventDefault();
        click();
      }}
      htmlStyle={{ color: 'red' }}
    >
      자세히 보기
    </Button>,
  );
  const link = screen.getByRole('link', { name: '자세히 보기' });
  expect(ref.current).toBe(link);
  expect(link).toHaveAttribute('href', '/next');
  expect(link).toHaveStyle({ color: 'rgb(255, 0, 0)' });
  await userEvent.click(link);
  expect(click).toHaveBeenCalledTimes(1);

  rerender(
    <Button as="a" href="/next" disabled onClick={click}>
      자세히 보기
    </Button>,
  );
  const disabledLink = screen.getByText('자세히 보기');
  expect(disabledLink).toHaveAttribute('aria-disabled', 'true');
  expect(disabledLink).not.toHaveAttribute('href');
  expect(disabledLink).toHaveAttribute('tabindex', '-1');
  await userEvent.click(disabledLink);
  expect(click).toHaveBeenCalledTimes(1);

  rerender(
    <Button as="a" href="/next" loading onClick={click}>
      자세히 보기
    </Button>,
  );
  expect(screen.getByText('자세히 보기').closest('a')).toHaveAttribute('aria-busy', 'true');
  expect(screen.getByText('자세히 보기').closest('a')).not.toHaveAttribute('href');
});

test.each([
  ['glass', 'ds-button--glass'],
  ['glass-prominent', 'ds-button--glass-prominent'],
] as const)('%s buttons use the glass surface and swell on press', (variant, modifier) => {
  render(
    <Button variant={variant} color="danger">
      계속
    </Button>,
  );
  const button = screen.getByRole('button', { name: '계속' });
  expect(button).toHaveClass('ds-glass', modifier, 'ds:active:scale-106');
  expect(button).not.toHaveClass('ds:active:scale-95', 'ds:border-0', 'ds:bg-danger');
});

test('existing variants keep the solid press and no glass', () => {
  render(<Button>계속</Button>);
  const button = screen.getByRole('button', { name: '계속' });
  expect(button).toHaveClass('ds:bg-primary', 'ds:active:scale-95', 'ds:border-0');
  expect(button).not.toHaveClass('ds-glass');
});
