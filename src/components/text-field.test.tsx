import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TextField } from './text-field';
test('connects unique labels and errors while preserving external descriptions', () => {
  render(
    <>
      <span id="extra">필수 항목</span>
      <TextField label="이름" error="이름을 입력해 주세요" aria-describedby="extra" />
      <TextField label="별명" description="공개되는 이름이에요" />
    </>,
  );
  const name = screen.getByRole('textbox', { name: '이름' });
  expect(name.id).not.toBe(screen.getByRole('textbox', { name: '별명' }).id);
  expect(name).toHaveAttribute('aria-invalid', 'true');
  expect(name).toHaveAccessibleDescription('필수 항목 이름을 입력해 주세요');
  expect(screen.getByLabelText('별명')).toHaveAccessibleDescription('공개되는 이름이에요');
});
test('supports native defaultValue, form data and controlled values', async () => {
  const { rerender } = render(
    <form aria-label="프로필">
      <TextField label="이름" name="name" defaultValue="김" />
    </form>,
  );
  await userEvent.type(screen.getByLabelText('이름'), '민지');
  expect(new FormData(screen.getByRole('form') as HTMLFormElement).get('name')).toBe('김민지');
  rerender(<TextField label="이름" value="고정" readOnly />);
  await userEvent.type(screen.getByLabelText('이름'), '변경');
  expect(screen.getByLabelText('이름')).toHaveValue('고정');
});
