import { render, screen } from '@testing-library/react';
import { Badge } from './badge';

test('badges use the soft background by default', () => {
  render(<Badge tone="success">승인</Badge>);
  expect(screen.getByText('승인')).toHaveClass('ds:bg-success-soft', 'ds:text-success');
});

test('fill badges use the strong background with surface text', () => {
  render(
    <>
      <Badge tone="success" variant="fill">
        열림
      </Badge>
      <Badge tone="neutral" variant="fill">
        초안
      </Badge>
    </>,
  );
  expect(screen.getByText('열림')).toHaveClass('ds:bg-success', 'ds:text-surface');
  expect(screen.getByText('초안')).toHaveClass('ds:bg-muted', 'ds:text-surface');
});
