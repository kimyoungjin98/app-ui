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
    'ds:rounded-full',
    'ds:size-11!',
  );
});

test('an explicit size keeps the circle but not the 44px default', () => {
  render(
    <IconButton aria-label="검색" variant="glass" size="large">
      <svg />
    </IconButton>,
  );
  const button = screen.getByRole('button', { name: '검색' });
  expect(button).toHaveClass('ds:rounded-full', 'ds:h-12');
  expect(button).not.toHaveClass('ds:size-11!');
});

test('non-glass icon buttons are unchanged', () => {
  render(
    <IconButton aria-label="닫기">
      <svg />
    </IconButton>,
  );
  expect(screen.getByRole('button', { name: '닫기' })).not.toHaveClass('ds-glass', 'ds:rounded-full');
});
