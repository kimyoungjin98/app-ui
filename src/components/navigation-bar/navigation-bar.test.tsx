import { act, render, screen } from '@testing-library/react';
import { NavigationBar } from './navigation-bar';

afterEach(() => {
  window.scrollY = 0;
});

test('bar variant renders one glass pill with leading, title and trailing slots', () => {
  render(
    <NavigationBar
      aria-label="상단"
      leading={<a href="/">홈</a>}
      title="오늘"
      trailing={<button type="button">추가</button>}
    />,
  );
  const header = screen.getByLabelText('상단');
  expect(header.tagName).toBe('HEADER');
  expect(header).toHaveAttribute('data-variant', 'bar');
  expect(header).toHaveAttribute('data-position', 'sticky');
  expect(header.querySelectorAll('.ds-glass')).toHaveLength(1);
  expect(header.querySelector('.ds-navigation-bar__title')).toHaveTextContent('오늘');
  expect(screen.getByRole('link', { name: '홈' }).parentElement).toHaveClass(
    'ds-navigation-bar__leading',
  );
  expect(screen.getByRole('button', { name: '추가' }).parentElement).toHaveClass(
    'ds-navigation-bar__trailing',
  );
});

test('floating variant has no bar surface and marks scroll from the window', () => {
  render(<NavigationBar aria-label="상단" variant="floating" title="오늘" className="lg:hidden" />);
  const header = screen.getByLabelText('상단');
  expect(header.querySelector('.ds-glass')).toBeNull();
  expect(header).toHaveClass('ds-navigation-bar', 'lg:hidden');
  expect(header).not.toHaveAttribute('data-scrolled');

  act(() => {
    window.scrollY = 120;
    window.dispatchEvent(new Event('scroll'));
  });
  expect(header).toHaveAttribute('data-scrolled');
});

test('scrolled prop overrides window scroll for custom scroll containers', () => {
  const { rerender } = render(<NavigationBar aria-label="상단" scrolled title="오늘" />);
  expect(screen.getByLabelText('상단')).toHaveAttribute('data-scrolled');
  rerender(<NavigationBar aria-label="상단" scrolled={false} title="오늘" />);
  expect(screen.getByLabelText('상단')).not.toHaveAttribute('data-scrolled');
});
