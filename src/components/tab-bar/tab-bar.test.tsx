/// <reference types="node" />
import { act, render, screen } from '@testing-library/react';
import { forwardRef, StrictMode, type ComponentPropsWithRef } from 'react';
import { TabBar } from './tab-bar';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const css = readFileSync(resolve(__dirname, 'tab-bar.css'), 'utf8');

// A router link stand-in: a custom component that renders its own <a>.
const FakeLink = forwardRef<HTMLAnchorElement, ComponentPropsWithRef<'a'> & { to: string }>(
  function FakeLink({ to, ...props }, ref) {
    return <a ref={ref} href={to} data-router-link="" {...props} />;
  },
);

function stubLayout() {
  // jsdom has no layout; give every item a width and a position from its index.
  const width = vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(80);
  const left = vi
    .spyOn(HTMLElement.prototype, 'offsetLeft', 'get')
    .mockImplementation(function (this: HTMLElement) {
      const cell = this.closest('li');
      return cell ? Array.from(cell.parentElement!.children).indexOf(cell) * 80 + 4 : 0;
    });
  return () => {
    width.mockRestore();
    left.mockRestore();
  };
}

function Bar({ active }: { active: number }) {
  return (
    <TabBar aria-label="주요 메뉴">
      <TabBar.Item href="/today" icon={<svg />} label="오늘" active={active === 0} />
      <TabBar.Item
        icon={<svg />}
        label="캘린더"
        active={active === 1}
        className="extra"
        render={<FakeLink to="/calendar" className="from-link" />}
      />
      <TabBar.Item href="/settings" icon={<svg />} label="설정" active={active === 2} />
    </TabBar>
  );
}

test('renders a labelled navigation with a glass pill and list items', () => {
  render(<Bar active={0} />);
  const nav = screen.getByRole('navigation', { name: '주요 메뉴' });
  expect(nav).toHaveClass('ds-tab-bar');
  expect(nav).toHaveAttribute('data-position', 'fixed');
  expect(nav.querySelector('.ds-tab-bar__bar')).toHaveClass('ds-glass');
  expect(screen.getAllByRole('listitem')).toHaveLength(3);
});

test('marks only the active item with aria-current="page"', () => {
  render(<Bar active={0} />);
  expect(screen.getByRole('link', { name: '오늘' })).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('link', { name: '캘린더' })).not.toHaveAttribute('aria-current');
  expect(screen.getByRole('link', { name: '설정' })).not.toHaveAttribute('aria-current');
});

test('renders a custom link element with merged props and content', () => {
  render(<Bar active={1} />);
  const link = screen.getByRole('link', { name: '캘린더' });
  expect(link).toHaveAttribute('data-router-link');
  expect(link).toHaveAttribute('href', '/calendar');
  expect(link).toHaveAttribute('aria-current', 'page');
  expect(link).toHaveClass('ds-tab-bar__item', 'from-link', 'extra');
});

test('renders one hidden indicator and keeps the CSS fallback until it can measure', () => {
  render(<Bar active={0} />);
  const nav = screen.getByRole('navigation');
  const indicators = nav.querySelectorAll('.ds-tab-bar__indicator');
  expect(indicators).toHaveLength(1);
  expect(indicators[0]).toHaveAttribute('aria-hidden', 'true');
  // jsdom reports zero width, so the bar is not ready and the item draws the lens itself.
  expect(nav).not.toHaveAttribute('data-ready');
});

test('still turns on the slide animation after a StrictMode effect re-run', async () => {
  const restore = stubLayout();
  render(
    <StrictMode>
      <Bar active={0} />
    </StrictMode>,
  );
  const nav = screen.getByRole('navigation');
  expect(nav).toHaveAttribute('data-ready');

  await act(() => new Promise((resolve) => requestAnimationFrame(resolve)));
  expect(nav).toHaveAttribute('data-animate');
  restore();
});

test('places the indicator without animation first, then slides to the new active item', async () => {
  const restore = stubLayout();
  const { rerender } = render(<Bar active={0} />);
  const nav = screen.getByRole('navigation');
  const indicator = nav.querySelector<HTMLElement>('.ds-tab-bar__indicator')!;

  expect(nav).toHaveAttribute('data-ready');
  expect(nav).not.toHaveAttribute('data-animate');
  expect(indicator.style.width).toBe('80px');
  expect(indicator.style.transform).toBe('translateX(4px)');

  await act(() => new Promise((resolve) => requestAnimationFrame(resolve)));
  expect(nav).toHaveAttribute('data-animate');

  rerender(<Bar active={2} />);
  await act(() => Promise.resolve());
  expect(indicator.style.transform).toBe('translateX(164px)');
  restore();
});

test('static position and maxWidth leave placement to the host', () => {
  render(
    <TabBar aria-label="탭" position="static" maxWidth={360} className="lg:hidden">
      <TabBar.Item href="/" icon={null} label="홈" active />
    </TabBar>,
  );
  const nav = screen.getByRole('navigation', { name: '탭' });
  expect(nav).toHaveAttribute('data-position', 'static');
  expect(nav).toHaveClass('lg:hidden');
  expect(nav.style.getPropertyValue('--ds-tab-bar-max-width')).toBe('360px');
});

test('stylesheet keeps motion and transparency fallbacks', () => {
  expect(css).toMatch(/prefers-reduced-motion: reduce/);
  expect(css).toMatch(/prefers-reduced-transparency: reduce\), \(prefers-contrast: more\)/);
  expect(css).toMatch(/--ds-glass-indicator-fallback/);
  expect(css).toMatch(/transform var\(--ds-duration-slide\) var\(--ds-ease-spring\)/);
});

test('labels are visible by default and the bar says so', () => {
  render(<Bar active={0} />);
  expect(screen.getByRole('navigation', { name: '주요 메뉴' })).toHaveAttribute(
    'data-label-visibility',
    'visible',
  );
});

test('labelVisibility="hidden" keeps each label as the accessible name', () => {
  render(
    <TabBar aria-label="주요 메뉴" labelVisibility="hidden">
      <TabBar.Item href="/today" icon={<svg />} label="오늘" active />
      <TabBar.Item href="/calendar" icon={<svg />} label="캘린더" />
    </TabBar>,
  );
  const nav = screen.getByRole('navigation', { name: '주요 메뉴' });
  expect(nav).toHaveAttribute('data-label-visibility', 'hidden');
  expect(screen.getByRole('link', { name: '오늘' })).toHaveAttribute('aria-current', 'page');
  expect(screen.getByRole('link', { name: '캘린더' })).toBeInTheDocument();
  // The label stays in the DOM (visually hidden by CSS), not removed.
  expect(nav.querySelectorAll('.ds-tab-bar__label')).toHaveLength(2);
});

test('hidden labels are visually hidden with larger icons, content-colored items and a deeper lens', () => {
  expect(css).toMatch(
    /\[data-label-visibility='hidden'\] \{\s*--ds-tab-bar-item-color: var\(--ds-content\);\s*--ds-tab-bar-indicator: var\(--ds-glass-indicator-strong\);/,
  );
  expect(css).toMatch(/\[data-label-visibility='hidden'\] \.ds-tab-bar__label \{[^}]*clip-path: inset\(50%\)/);
  expect(css).toMatch(/\[data-label-visibility='hidden'\] \.ds-tab-bar__icon \{\s*width: 26px;\s*height: 26px;/);
  expect(css).toMatch(/color: var\(--ds-tab-bar-item-color, var\(--ds-muted\)\)/);
});

test('activeIcon replaces the icon only while the item is active', () => {
  const { rerender } = render(
    <TabBar aria-label="주요 메뉴">
      <TabBar.Item
        href="/today"
        icon={<svg data-testid="outline" />}
        activeIcon={<svg data-testid="filled" />}
        label="오늘"
        active
      />
    </TabBar>,
  );
  expect(screen.getByTestId('filled')).toBeInTheDocument();
  expect(screen.queryByTestId('outline')).toBeNull();

  rerender(
    <TabBar aria-label="주요 메뉴">
      <TabBar.Item
        href="/today"
        icon={<svg data-testid="outline" />}
        activeIcon={<svg data-testid="filled" />}
        label="오늘"
        active={false}
      />
    </TabBar>,
  );
  expect(screen.getByTestId('outline')).toBeInTheDocument();
  expect(screen.queryByTestId('filled')).toBeNull();
});
