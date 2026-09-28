import { fireEvent, render, screen } from '@testing-library/react';
import { TextField } from './text-field';

function control(input: HTMLElement) {
  return input.closest<HTMLElement>('.ds-text-field__control')!;
}

test('renders label, input and message geometry as React style data', () => {
  const { container } = render(<TextField label="이메일" labelOption="sustain" help="도움말" />);
  expect(container.querySelector<HTMLElement>('label')!.style.padding).toBe('0px 24px 6px');
  expect(container.querySelector<HTMLElement>('.ds-text-field__body')!.style.paddingInline).toBe(
    '20px',
  );
  expect(control(screen.getByLabelText('이메일')).style.fontSize).toBe('17px');
  expect(screen.getByText('도움말').style.padding).toBe('6px 24px 0px');
  expect(container.innerHTML).not.toContain('ds:');
});

test('updates focus styling while preserving input callbacks and custom styles', () => {
  const onFocus = vi.fn();
  const onBlur = vi.fn();
  render(
    <TextField
      label="이메일"
      labelOption="sustain"
      onFocus={onFocus}
      onBlur={onBlur}
      style={{ fontSize: 18 }}
    />,
  );
  const input = screen.getByLabelText('이메일');
  expect(input.style.fontSize).toBe('18px');
  fireEvent.focus(input);
  expect(control(input).style.backgroundColor).toBe('var(--ds-field-focus)');
  expect(onFocus).toHaveBeenCalledOnce();
  fireEvent.blur(input);
  expect(control(input).style.backgroundColor).toBe('var(--ds-field-background)');
  expect(onBlur).toHaveBeenCalledOnce();
});

test('keeps error styling when an invalid input gains focus', () => {
  render(<TextField label="이름" error="이름을 입력해 주세요" />);
  const input = screen.getByLabelText('이름');
  const background = control(input).style.backgroundColor;
  expect(background).toContain('var(--ds-field-error)');
  fireEvent.focus(input);
  expect(control(input).style.backgroundColor).toBe(background);
});

test('button fields use the same React geometry and focus styles', () => {
  render(
    <TextField.Button
      label="직업"
      labelOption="sustain"
      placeholder="선택"
      right={<span>선택</span>}
    />,
  );
  const button = screen.getByRole('button');
  expect(button.style.fontSize).toBe('17px');
  fireEvent.focus(button);
  expect(button.style.backgroundColor).toBe('var(--ds-field-focus)');
});
