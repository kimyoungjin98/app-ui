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

test('supports documented variants, adornments, and companion fields', async () => {
  render(
    <>
      <TextField
        label="금액"
        variant="line"
        labelOption="sustain"
        prefix="$"
        suffix="원"
        help="금액을 입력해 주세요"
        hasError
      />
      <TextField.Clearable label="검색" defaultValue="검색어" />
      <TextField.Password label="비밀번호" />
      <TextField.Button label="선택" placeholder="항목을 선택해 주세요" />
    </>,
  );

  expect(screen.getByLabelText('금액')).toHaveAttribute('aria-invalid', 'true');
  expect(screen.getByText('금액을 입력해 주세요')).toBeVisible();
  expect(screen.getByRole('button', { name: '입력 내용 지우기' })).toBeVisible();
  expect(screen.getByLabelText('비밀번호')).toHaveAttribute('type', 'password');
  await userEvent.click(screen.getByRole('button', { name: '비밀번호 보기' }));
  expect(screen.getByLabelText('비밀번호')).toHaveAttribute('type', 'text');
  expect(screen.getByRole('button', { name: '항목을 선택해 주세요' })).toBeVisible();
});

test('appear labels follow the current controlled value without covering placeholders', () => {
  const { rerender } = render(
    <TextField label="금액" placeholder="입력해 주세요" value="" readOnly />,
  );
  expect(screen.getByText('금액')).not.toBeVisible();
  expect(screen.getByRole('textbox', { name: '금액' })).toHaveAttribute(
    'placeholder',
    '입력해 주세요',
  );
  rerender(<TextField label="금액" value="100" readOnly />);
  expect(screen.getByText('금액')).toBeVisible();
  rerender(<TextField label="금액" value="" readOnly />);
  expect(screen.getByText('금액')).not.toBeVisible();
});

test('clearable follows controlled updates and disables its action with the field', () => {
  const { rerender } = render(<TextField.Clearable label="검색" value="" readOnly />);
  rerender(<TextField.Clearable label="검색" value="검색어" readOnly disabled />);
  expect(screen.getByRole('button', { name: '입력 내용 지우기' })).toBeDisabled();
});
