import { render, screen } from '@testing-library/react';
import { ThemeProvider } from '../../theme/theme-provider';
import { Dialog } from './dialog';
import { MessageDialog } from './message-dialog';

test('custom dialogs use the strong glass surface over a color-fading dimmer', () => {
  render(
    <ThemeProvider>
      <Dialog defaultOpen trigger={<button type="button">열기</button>} title="할 일 수정">
        <input aria-label="제목" />
      </Dialog>
    </ThemeProvider>,
  );
  const dialog = screen.getByRole('dialog', { name: '할 일 수정' });
  expect(dialog).toHaveClass('ds-dialog', 'ds-glass', 'ds-dialog--custom');
  expect(dialog).not.toHaveClass('ds:bg-surface');
  expect(dialog.parentElement).toHaveClass('ds:bg-dimmer', 'ds:animate-dialog-dim-in');
});

test('message dialogs use the glass surface', () => {
  render(
    <ThemeProvider>
      <MessageDialog open title="삭제할까요?">{null}</MessageDialog>
    </ThemeProvider>,
  );
  expect(screen.getByRole('alertdialog')).toHaveClass('ds-dialog', 'ds-glass', 'ds-dialog--message');
});

test('custom dialogs keep the title row with the close button in a sticky header', () => {
  render(
    <ThemeProvider>
      <Dialog defaultOpen trigger={<button type="button">열기</button>} title="할 일 수정">
        <input aria-label="제목" />
      </Dialog>
    </ThemeProvider>,
  );
  const dialog = screen.getByRole('dialog', { name: '할 일 수정' });
  const header = dialog.firstElementChild;
  expect(header).toHaveClass('ds-dialog__header');
  expect(header).toContainElement(screen.getByText('할 일 수정'));
  expect(header).toContainElement(screen.getByRole('button', { name: '닫기' }));
});
