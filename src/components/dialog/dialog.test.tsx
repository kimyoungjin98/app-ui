import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ThemeProvider } from '../../theme/theme-provider';
import { Button } from '../button/button';
import { TextField } from '../text-field/text-field';
import { Dialog } from './dialog';
test('inherits the theme through its portal and returns focus after Escape', async () => {
  render(
    <ThemeProvider theme="dark">
      <Dialog trigger={<Button>수정</Button>} title="프로필 수정">
        <TextField label="이름" />
      </Dialog>
    </ThemeProvider>,
  );
  await userEvent.click(screen.getByRole('button', { name: '수정' }));
  expect(screen.getByRole('dialog')).toHaveAccessibleName('프로필 수정');
  expect(screen.getByRole('dialog').closest('[data-theme]')).toHaveAttribute('data-theme', 'dark');
  await userEvent.keyboard('{Escape}');
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  expect(screen.getByRole('button', { name: '수정' })).toHaveFocus();
});
test('supports defaultOpen and a labelled close button', async () => {
  render(
    <ThemeProvider>
      <Dialog
        defaultOpen
        title="알림"
        description="설정을 확인해 주세요"
        trigger={<Button>보기</Button>}
      >
        내용
      </Dialog>
    </ThemeProvider>,
  );
  expect(screen.getByRole('dialog')).toHaveAccessibleDescription('설정을 확인해 주세요');
  await userEvent.click(screen.getByRole('button', { name: '닫기' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});
