/// <reference types="node" />
import { act, fireEvent, render, screen } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { useState } from 'react';
import { SegmentedControl } from '../../index';

const css = readFileSync(resolve(__dirname, 'segmented-control.css'), 'utf8');

function stubLayout() {
  // jsdom has no layout; give every item a width and a position from its index.
  const width = vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(100);
  const left = vi
    .spyOn(HTMLElement.prototype, 'offsetLeft', 'get')
    .mockImplementation(function (this: HTMLElement) {
      if (!this.classList.contains('ds-segmented-control__item')) {
        return 0;
      }
      return Array.from(this.parentElement!.children).indexOf(this) * 100 + 3;
    });
  return () => {
    width.mockRestore();
    left.mockRestore();
  };
}

function Kinds({ onChange = () => {}, disabled }: { onChange?: (value: string) => void; disabled?: string }) {
  const [value, setValue] = useState('task');
  return (
    <SegmentedControl
      aria-label="종류"
      value={value}
      onValueChange={(next) => {
        setValue(next);
        onChange(next);
      }}
    >
      <SegmentedControl.Item value="task">할 일</SegmentedControl.Item>
      <SegmentedControl.Item value="routine" disabled={disabled === 'routine'}>
        루틴
      </SegmentedControl.Item>
      <SegmentedControl.Item value="mindset">다짐</SegmentedControl.Item>
    </SegmentedControl>
  );
}

test('renders a labelled radio group with the selected item checked', () => {
  render(<Kinds />);
  expect(screen.getByRole('radiogroup', { name: '종류' })).toHaveClass('ds-segmented-control');
  expect(screen.getByRole('radio', { name: '할 일' })).toHaveAttribute('aria-checked', 'true');
  expect(screen.getByRole('radio', { name: '루틴' })).toHaveAttribute('aria-checked', 'false');
});

test('the track is not glass: it sits inside glass dialogs', () => {
  render(<Kinds />);
  expect(screen.getByRole('radiogroup')).not.toHaveClass('ds-glass');
});

test('clicking an item selects it', () => {
  const onChange = vi.fn();
  render(<Kinds onChange={onChange} />);
  fireEvent.click(screen.getByRole('radio', { name: '다짐' }));
  expect(onChange).toHaveBeenCalledWith('mindset');
  expect(screen.getByRole('radio', { name: '다짐' })).toHaveAttribute('aria-checked', 'true');
});

test('clicking the selected item does not call onValueChange', () => {
  const onChange = vi.fn();
  render(<Kinds onChange={onChange} />);
  fireEvent.click(screen.getByRole('radio', { name: '할 일' }));
  expect(onChange).not.toHaveBeenCalled();
});

test('only the selected item is in the tab order', () => {
  render(<Kinds />);
  expect(screen.getByRole('radio', { name: '할 일' })).toHaveAttribute('tabindex', '0');
  expect(screen.getByRole('radio', { name: '루틴' })).toHaveAttribute('tabindex', '-1');
});

test('arrow keys move focus and selection, wrap around, and skip disabled items', () => {
  const onChange = vi.fn();
  render(<Kinds onChange={onChange} disabled="routine" />);
  const task = screen.getByRole('radio', { name: '할 일' });
  task.focus();
  fireEvent.keyDown(task, { key: 'ArrowRight' });
  const mindset = screen.getByRole('radio', { name: '다짐' });
  expect(mindset).toHaveFocus();
  expect(onChange).toHaveBeenLastCalledWith('mindset');
  fireEvent.keyDown(mindset, { key: 'ArrowRight' });
  expect(task).toHaveFocus();
  expect(onChange).toHaveBeenLastCalledWith('task');
  fireEvent.keyDown(task, { key: 'End' });
  expect(mindset).toHaveFocus();
  fireEvent.keyDown(mindset, { key: 'Home' });
  expect(task).toHaveFocus();
});

test('switching items lifts the shared glass lens, then settles on the new item', async () => {
  const restore = stubLayout();
  render(<Kinds />);
  const group = screen.getByRole('radiogroup');
  const lens = group.querySelector<HTMLElement>('.ds-segmented-control__lens')!;
  const content = group.querySelector<HTMLElement>('.ds-segmented-control__lens-content')!;
  expect(group).toHaveAttribute('data-ready');
  expect(content).toHaveAttribute('inert');
  await act(() => new Promise((resolve) => requestAnimationFrame(resolve)));

  fireEvent.click(screen.getByRole('radio', { name: '다짐' }));
  await act(() => Promise.resolve());
  expect(group).toHaveAttribute('data-moving');
  expect(content.querySelectorAll('.ds-segmented-control__item')).toHaveLength(3);
  // The copy in the lens is hidden from assistive tech, so the real items stay unique.
  expect(screen.getAllByRole('radio', { name: '다짐' })).toHaveLength(1);

  await act(() => new Promise((resolve) => setTimeout(resolve, 2000)));
  expect(group).not.toHaveAttribute('data-moving');
  expect(lens.style.translate).toBe('203px 0');
  restore();
});

test('stylesheet keeps the no-JS thumb and the reduced motion fallback', () => {
  expect(css).toContain(':not([data-ready]) .ds-segmented-control__item[data-active]');
  expect(css).toContain('prefers-reduced-motion: reduce');
  expect(css).not.toContain('backdrop-filter');
});
