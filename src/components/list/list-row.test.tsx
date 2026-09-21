import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ListRow } from '../list-row';
test('exposes actionable rows to keyboard users', async () => {
  const click = vi.fn();
  render(
    <>
      <ListRow title="계정" description="설정 변경" onClick={click} />
      <ListRow title="버전" trailing="0.1.0" />
    </>,
  );
  await userEvent.tab();
  expect(screen.getByRole('button', { name: /계정/ })).toHaveFocus();
  await userEvent.keyboard('{Enter} ');
  expect(click).toHaveBeenCalledTimes(2);
  expect(screen.getAllByRole('button')).toHaveLength(1);
});
