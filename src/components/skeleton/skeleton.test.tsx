import { render, screen, within } from '@testing-library/react';
import { Skeleton } from './skeleton';
import { ListRowLoader } from '../list/list-row-loader';

test.each([
  ['topList', ['title', 'list']],
  ['topListWithIcon', ['title', 'listWithIcon']],
  ['amountTopList', ['title', 'subtitle', 'list']],
  ['amountTopListWithIcon', ['title', 'subtitle', 'listWithIcon']],
  ['subtitleList', ['subtitle', 'list']],
  ['subtitleListWithIcon', ['subtitle', 'listWithIcon']],
  ['listOnly', ['list']],
  ['listWithIconOnly', ['listWithIcon']],
  ['cardOnly', ['card']],
] as const)('%s renders its documented structure', (pattern, expected) => {
  render(<Skeleton pattern={pattern} repeatLastItemCount={1} />);
  const status = screen.getByRole('status', { name: '불러오는 중' });
  expect(
    Array.from(status.querySelectorAll<HTMLElement>('[data-kind]')).map(
      (item) => item.dataset.kind,
    ),
  ).toEqual(expected);
  expect(within(status).queryAllByRole('status')).toHaveLength(0);
});

test('custom modules override the pattern and repeat only the last module', () => {
  render(
    <Skeleton
      pattern="cardOnly"
      custom={['title', 'subtitle', 'spacer(20)', 'card']}
      repeatLastItemCount={3}
    />,
  );
  const status = screen.getByRole('status');
  expect(
    Array.from(status.querySelectorAll<HTMLElement>('[data-kind]')).map(
      (item) => item.dataset.kind,
    ),
  ).toEqual(['title', 'subtitle', 'spacer', 'card', 'card', 'card']);
  expect(status.querySelector('[data-kind="spacer"]')).toHaveStyle({ height: '20px' });
});

test('default and infinite repetition use three and thirty final modules', () => {
  const { rerender } = render(<Skeleton pattern="listOnly" />);
  expect(document.querySelectorAll('[data-kind]')).toHaveLength(3);
  rerender(<Skeleton pattern="listOnly" repeatLastItemCount="infinite" />);
  expect(document.querySelectorAll('[data-kind]')).toHaveLength(30);
  rerender(<Skeleton pattern="listOnly" repeatLastItemCount={0} />);
  expect(document.querySelectorAll('[data-kind]')).toHaveLength(0);
});

test('background and height apply without leaking visual shapes to assistive technology', () => {
  render(
    <Skeleton
      pattern="listWithIconOnly"
      repeatLastItemCount={1}
      background="white"
      height={120}
      className="extra"
    />,
  );
  const status = screen.getByRole('status', { name: '불러오는 중' });
  expect(status).toHaveAttribute('data-background', 'white');
  expect(status).toHaveStyle({ height: '120px' });
  expect(status).toHaveClass('extra');
  expect(status.querySelector('[aria-hidden="true"]')).toBeInTheDocument();
});

test('play hide retains geometry but hides the loading announcement', () => {
  const { container } = render(<Skeleton play="hide" custom={['card']} repeatLastItemCount={1} />);
  expect(screen.queryByRole('status')).toBeNull();
  expect(container.querySelector('.ds-skeleton')).toHaveAttribute('data-play', 'hide');
  expect(document.querySelectorAll('[data-kind]')).toHaveLength(1);
});

test('ListRowLoader uses Skeleton patterns and retains its public options', () => {
  const { rerender } = render(<ListRowLoader type="circle" verticalPadding="extraSmall" />);
  expect(screen.getByRole('status')).toHaveAttribute('data-pattern', 'listWithIconOnly');
  expect(screen.getByRole('status').closest('[data-loader-shape]')).toHaveAttribute(
    'data-loader-shape',
    'circle',
  );
  rerender(<ListRowLoader type="bar" verticalPadding="large" />);
  expect(screen.getByRole('status')).toHaveAttribute('data-pattern', 'listOnly');
});
