import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Checkbox } from './checkbox';
import { Switch } from './switch';
describe.each([
  { Component: Checkbox, role: 'checkbox' },
  { Component: Switch, role: 'switch' },
])('$role', ({ Component, role }) => {
  test('supports uncontrolled keyboard selection and native form values', async () => {
    render(
      <form aria-label="선택">
        <Component label="알림" name="notice" value="yes" />
      </form>,
    );
    await userEvent.tab();
    await userEvent.keyboard(' ');
    expect(screen.getByRole(role)).toBeChecked();
    expect(new FormData(screen.getByRole('form') as HTMLFormElement).get('notice')).toBe('yes');
  });
  test('respects controlled and disabled state', async () => {
    const changed = vi.fn();
    const { rerender } = render(
      <Component label="알림" checked={false} onCheckedChange={changed} />,
    );
    await userEvent.click(screen.getByRole(role));
    expect(changed).toHaveBeenCalledWith(true);
    expect(screen.getByRole(role)).not.toBeChecked();
    rerender(<Component label="알림" checked disabled onCheckedChange={changed} />);
    await userEvent.click(screen.getByRole(role));
    expect(changed).toHaveBeenCalledTimes(1);
    expect(screen.getByRole(role)).toBeChecked();
  });
  test('updates controlled state through its callback', async () => {
    function Example() {
      const [checked, setChecked] = useState(false);
      return <Component label="알림" checked={checked} onCheckedChange={setChecked} />;
    }
    render(<Example />);
    await userEvent.click(screen.getByRole(role));
    expect(screen.getByRole(role)).toBeChecked();
  });
});
