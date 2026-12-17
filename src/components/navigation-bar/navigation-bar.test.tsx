/// <reference types="node" />
import { act, render, screen } from '@testing-library/react';
import { NavigationBar } from './navigation-bar';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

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
  render(<NavigationBar aria-label="상단" variant="floating" className="lg:hidden" />);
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

test('floating title sits on a glass card with an optional subtitle', () => {
  render(
    <NavigationBar
      aria-label="상단"
      variant="floating"
      leading={<svg data-testid="brand" />}
      title="딸깍 일정 관리"
      subtitle="오늘 할 일 3개"
      trailing={<button type="button">알림</button>}
    />,
  );
  const header = screen.getByLabelText('상단');
  const card = header.querySelector('.ds-navigation-bar__title-card');
  expect(card).toHaveClass('ds-glass');
  expect(header.querySelectorAll('.ds-glass')).toHaveLength(1);
  expect(card?.querySelector('.ds-navigation-bar__title-text')).toHaveTextContent('딸깍 일정 관리');
  expect(card?.querySelector('.ds-navigation-bar__subtitle')).toHaveTextContent('오늘 할 일 3개');
  expect(screen.getByTestId('brand').parentElement).toHaveClass('ds-navigation-bar__leading');
});

test('floating title card leaves out the subtitle line when none is given', () => {
  render(<NavigationBar aria-label="상단" variant="floating" title="딸깍 뮤직" />);
  const header = screen.getByLabelText('상단');
  expect(header.querySelector('.ds-navigation-bar__title-card')).toHaveTextContent('딸깍 뮤직');
  expect(header.querySelector('.ds-navigation-bar__subtitle')).toBeNull();
});

test('bar variant ignores subtitle and keeps its single glass pill', () => {
  render(<NavigationBar aria-label="상단" title="오늘" subtitle="부제" />);
  const header = screen.getByLabelText('상단');
  expect(header.querySelectorAll('.ds-glass')).toHaveLength(1);
  expect(header.querySelector('.ds-navigation-bar__title-card')).toBeNull();
  expect(header).not.toHaveTextContent('부제');
});

test('floating scroll edge blurs on a sibling layer only while scrolled, with a mask and fallbacks', () => {
  const css = readFileSync(resolve(__dirname, 'navigation-bar.css'), 'utf8');
  const edge = css.match(/\[data-variant='floating'\]::before \{[^}]*\}/)?.[0] ?? '';
  const scrolled = css.match(/\[data-variant='floating'\]\[data-scrolled\]::before \{[^}]*\}/)?.[0] ?? '';
  // The blur only runs while scrolled; at the top the edge is invisible and would still be redrawn.
  expect(edge).not.toMatch(/backdrop-filter/);
  expect(scrolled).toMatch(/backdrop-filter: blur\(/);
  expect(edge).toMatch(/mask-image: linear-gradient\(/);
  expect(css).toMatch(/prefers-reduced-transparency: reduce\), \(prefers-contrast: more\)/);
  // The bar itself never gets a backdrop-filter, so the glass card and buttons can see the page.
  expect(css).not.toMatch(/\.ds-navigation-bar__bar \{[^}]*backdrop-filter/);
  expect(css).toMatch(/@container \(max-width: 96px\)/);
});
