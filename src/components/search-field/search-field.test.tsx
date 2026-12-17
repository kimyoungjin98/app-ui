import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { SearchField } from '../../index';

test('renders an accessible search input with a search icon', () => {
  const { container } = render(<SearchField placeholder="검색어를 입력하세요" />);

  expect(screen.getByRole('searchbox')).toHaveAttribute('placeholder', '검색어를 입력하세요');
  expect(container.querySelector('[data-search-icon]')).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: '입력 내용 지우기' })).toBeNull();
});

test('clears an uncontrolled search and calls onDeleteClick', async () => {
  const onDeleteClick = vi.fn();
  const user = userEvent.setup();
  render(<SearchField onDeleteClick={onDeleteClick} />);

  await user.type(screen.getByRole('searchbox'), '토스');
  await user.click(screen.getByRole('button', { name: '입력 내용 지우기' }));

  expect(screen.getByRole('searchbox')).toHaveValue('');
  expect(screen.getByRole('searchbox')).toHaveFocus();
  expect(onDeleteClick).toHaveBeenCalledOnce();
  expect(screen.queryByRole('button', { name: '입력 내용 지우기' })).toBeNull();
});

test('clears a controlled search through onChange without requiring onDeleteClick', async () => {
  const user = userEvent.setup();
  function ControlledSearch() {
    const [value, setValue] = useState('토스');
    return <SearchField value={value} onChange={(event) => setValue(event.target.value)} />;
  }

  render(<ControlledSearch />);
  await user.click(screen.getByRole('button', { name: '입력 내용 지우기' }));

  expect(screen.getByRole('searchbox')).toHaveValue('');
  expect(screen.queryByRole('button', { name: '입력 내용 지우기' })).toBeNull();
});

test('reserves space only when fixed and takeSpace is enabled', () => {
  const { container, rerender } = render(<SearchField fixed />);
  expect(container.querySelector('[data-search-field-spacer]')).toBeInTheDocument();
  expect(container.querySelector('[data-search-field-fixed]')).toBeInTheDocument();

  rerender(<SearchField fixed takeSpace={false} />);
  expect(container.querySelector('[data-search-field-spacer]')).toBeNull();

  rerender(<SearchField />);
  expect(container.querySelector('[data-search-field-fixed]')).toBeNull();
});

test('glass renders a floating glass pill and a transparent fixed strip', () => {
  const { container, rerender } = render(<SearchField glass fixed />);
  expect(container.querySelector('.ds-search-field')).toHaveClass('ds-search-field--glass');
  expect(container.querySelector('[data-search-field-fixed]')).toHaveClass(
    'ds-search-field__fixed--glass',
  );

  rerender(<SearchField />);
  expect(container.querySelector('.ds-search-field')).not.toHaveClass('ds-search-field--glass');
});
