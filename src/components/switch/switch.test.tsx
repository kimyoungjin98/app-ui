import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Switch } from './switch';

test('renders a switch whose thumb can turn into a glass lens while pressed', async () => {
  const onCheckedChange = vi.fn();
  render(<Switch label="알림" onCheckedChange={onCheckedChange} />);
  const input = screen.getByRole('switch', { name: '알림' });
  expect(input).toHaveClass('ds-switch__input');
  const thumb = input.parentElement!.querySelector('.ds-switch__track > .ds-switch__thumb');
  expect(thumb).toBeInTheDocument();
  // Colors come from switch.css so the pressed lens can replace them.
  expect(thumb).not.toHaveClass('ds:bg-white', 'ds:shadow-sm');

  await userEvent.click(input);
  expect(onCheckedChange).toHaveBeenCalledWith(true);
});
