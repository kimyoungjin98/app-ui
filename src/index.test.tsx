import { render, screen } from '@testing-library/react';
import { ListRowLoader } from './index';

test('exports ListRowLoader independently', () => {
  render(<ListRowLoader type="bar" />);

  expect(screen.getByRole('status')).toHaveAttribute('data-pattern', 'listOnly');
});
