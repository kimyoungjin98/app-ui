import { render, screen } from '@testing-library/react';
import { IconButton } from './icon-button';

test('glass icon buttons default to a 44px circle', () => {
  render(
    <IconButton aria-label="검색" variant="glass">
      <svg />
    </IconButton>,
  );
  expect(screen.getByRole('button', { name: '검색' })).toHaveClass(
    'ds-glass',
    'ds:rounded-full!',
    'ds:size-11!',
  );
});

test.each([
  ['small', 'ds:size-8!'],
  ['medium', 'ds:size-[38px]!'],
  ['large', 'ds:size-11!'],
  ['xlarge', 'ds:size-14!'],
] as const)('glass size %s sets the circle diameter (%s)', (size, diameter) => {
  render(
    <IconButton aria-label="검색" variant="glass" size={size}>
      <svg />
    </IconButton>,
  );
  expect(screen.getByRole('button', { name: '검색' })).toHaveClass('ds:rounded-full!', diameter);
});

test('render turns a glass icon button into a link with merged classes', () => {
  render(
    <IconButton
      aria-label="설정"
      aria-current="page"
      variant="glass"
      size="large"
      render={<a href="/settings" className="from-link" />}
    >
      <svg />
      <span data-testid="badge">3</span>
    </IconButton>,
  );
  const link = screen.getByRole('link', { name: '설정' });
  expect(link).toHaveAttribute('href', '/settings');
  expect(link).toHaveAttribute('aria-current', 'page');
  expect(link).not.toHaveAttribute('type');
  expect(link).toHaveClass('ds-glass', 'ds-button--glass', 'ds:rounded-full!', 'ds:size-11!', 'from-link');
  expect(link).toContainElement(screen.getByTestId('badge'));
  expect(screen.queryByRole('button')).toBeNull();
});

test('a disabled rendered link is marked and ignores clicks', () => {
  const onClick = vi.fn();
  render(
    <IconButton aria-label="설정" variant="glass" size="large" disabled onClick={onClick} render={<a href="/settings" />}>
      <svg />
    </IconButton>,
  );
  const link = screen.getByRole('link', { name: '설정' });
  expect(link).toHaveAttribute('aria-disabled', 'true');
  expect(link).toHaveAttribute('tabindex', '-1');
  link.click();
  expect(onClick).not.toHaveBeenCalled();
});

test('non-glass icon buttons are unchanged', () => {
  render(
    <IconButton aria-label="닫기">
      <svg />
    </IconButton>,
  );
  expect(screen.getByRole('button', { name: '닫기' })).not.toHaveClass('ds-glass', 'ds:rounded-full');
});
