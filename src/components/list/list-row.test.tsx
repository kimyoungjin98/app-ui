import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ListRow } from './list-row';

test('renders a static row with composed content and no button', () => {
  render(
    <ListRow leading={<span>앞</span>} trailing={<span>뒤</span>}>
      <span>계좌</span>
    </ListRow>,
  );

  expect(screen.getByText('계좌').closest('.ds-list-row')?.tagName).toBe('DIV');
  expect(screen.queryByRole('button')).toBeNull();
  expect(screen.getByText('앞')).toBeInTheDocument();
  expect(screen.getByText('뒤')).toBeInTheDocument();
});

test('renders a chevron only when arrow is true', () => {
  const { rerender, container } = render(<ListRow>계좌</ListRow>);

  expect(container.querySelector('[data-list-row-arrow]')).toBeNull();
  rerender(<ListRow onClick={() => undefined}>계좌</ListRow>);
  expect(container.querySelector('[data-list-row-arrow]')).toBeNull();
  rerender(<ListRow arrow>계좌</ListRow>);
  expect(container.querySelector('[data-list-row-arrow]')).toBeInTheDocument();
});

test('uses a native button for a clickable row', async () => {
  const onClick = vi.fn();
  const user = userEvent.setup();
  render(<ListRow onClick={onClick}>계좌 상세</ListRow>);

  const row = screen.getByRole('button', { name: '계좌 상세' });
  await user.keyboard('{Tab}{Enter}');

  expect(onClick).toHaveBeenCalledTimes(1);
  expect(row.tagName).toBe('BUTTON');
});

test('disables a clickable row natively', async () => {
  const onClick = vi.fn();
  const user = userEvent.setup();
  render(
    <ListRow onClick={onClick} disabled>
      계좌 상세
    </ListRow>,
  );

  const row = screen.getByRole('button', { name: '계좌 상세' });
  expect(row).toBeDisabled();
  await user.click(row);
  expect(onClick).not.toHaveBeenCalled();
});
