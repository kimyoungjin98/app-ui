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
  expect(indicator.style.translate).toBe('4px 0');

  await act(() => new Promise((resolve) => requestAnimationFrame(resolve)));
  expect(nav).toHaveAttribute('data-animate');

  rerender(<Bar active={2} />);
  await act(() => Promise.resolve());
  expect(indicator.style.translate).toBe('164px 0');
  restore();
});

test('switching tabs lifts a lens holding an inert copy of the items, then clears it', async () => {
  const restore = stubLayout();
  const { rerender } = render(<Bar active={0} />);
  const nav = screen.getByRole('navigation');
  const lens = nav.querySelector<HTMLElement>('.ds-tab-bar__lens')!;
  const content = lens.querySelector<HTMLElement>('.ds-tab-bar__lens-content')!;
  const indicator = nav.querySelector<HTMLElement>('.ds-tab-bar__indicator')!;
  expect(lens).toHaveAttribute('aria-hidden', 'true');
  expect(content).toHaveAttribute('inert');
  // First placement never lifts.
  expect(nav).not.toHaveAttribute('data-moving');
  expect(content.childElementCount).toBe(0);

  await act(() => new Promise((resolve) => requestAnimationFrame(resolve)));
  rerender(<Bar active={2} />);
  await act(() => Promise.resolve());
  expect(nav).toHaveAttribute('data-moving');
  expect(content.querySelectorAll('.ds-tab-bar__item')).toHaveLength(3);
  // The lens starts from the old tab; the copy is shifted the other way so it stays aligned.
  expect(lens.style.translate).toBe('4px 0');
  expect(content.style.translate).toBe('-4px 0px');
  // Links in the copy are hidden from assistive tech, so the real ones stay unique.
  expect(screen.getAllByRole('link', { name: '설정' })).toHaveLength(1);

  // The springs settle well within two seconds.
  await act(() => new Promise((resolve) => setTimeout(resolve, 2000)));
  expect(nav).not.toHaveAttribute('data-moving');
  expect(content.childElementCount).toBe(0);
  expect(lens.style.translate).toBe('164px 0');
  expect(indicator.style.opacity).toBe('');
  expect(indicator.style.scale).toBe('');
  restore();
});

test('reduced motion moves the selection without lifting the lens', async () => {
  const restore = stubLayout();
  const matchMedia = vi.fn().mockReturnValue({ matches: true });
  vi.stubGlobal('matchMedia', matchMedia);
  const { rerender } = render(<Bar active={0} />);
  const nav = screen.getByRole('navigation');
  await act(() => new Promise((resolve) => requestAnimationFrame(resolve)));
  rerender(<Bar active={2} />);
  await act(() => Promise.resolve());
  expect(matchMedia).toHaveBeenCalledWith('(prefers-reduced-motion: reduce)');
  expect(nav).not.toHaveAttribute('data-moving');
  expect(nav.querySelector<HTMLElement>('.ds-tab-bar__indicator')!.style.translate).toBe('164px 0');
  vi.unstubAllGlobals();
  restore();
});

test('the lens filter strength is fixed in the markup, not animated per frame', () => {
  render(<Bar active={0} />);
  const maps = document.querySelectorAll('.ds-tab-bar__filters feDisplacementMap');
  expect(Array.from(maps, (map) => map.getAttribute('scale'))).toEqual(['16', '19', '22']);
});

test('measures the active item from the bar even when the list becomes its offsetParent', async () => {
  const restore = stubLayout();
  // While the lens moves the list has will-change: transform and becomes the items' offsetParent.
  // Items then report offsets from the list (4px less), and the list reports its 4px from the bar.
  const parent = vi.spyOn(HTMLElement.prototype, 'offsetParent', 'get').mockImplementation(function (this: HTMLElement) {
    if (this.classList.contains('ds-tab-bar__item')) {
      return this.closest('ul');
    }
    if (this.classList.contains('ds-tab-bar__list')) {
      return this.parentElement;
    }
    return null;
  });
  const left = vi.spyOn(HTMLElement.prototype, 'offsetLeft', 'get').mockImplementation(function (this: HTMLElement) {
    if (this.classList.contains('ds-tab-bar__list')) {
      return 4;
    }
    const cell = this.closest('li');
    return cell ? Array.from(cell.parentElement!.children).indexOf(cell) * 80 : 0;
  });
  const { rerender } = render(<Bar active={0} />);
  const indicator = document.querySelector<HTMLElement>('.ds-tab-bar__indicator')!;
  expect(indicator.style.translate).toBe('4px 0');
  rerender(<Bar active={2} />);
  await act(() => Promise.resolve());
  expect(indicator.style.translate).toBe('164px 0');
  parent.mockRestore();
  left.mockRestore();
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
  expect(css).toMatch(/translate var\(--ds-duration-slide\) var\(--ds-ease-spring\)/);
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

test('activeIcon is shown instead of the icon only while the item is active', () => {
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
  // Both stay in the DOM (the lens needs the active one); CSS shows the one for the item's state.
  expect(screen.getByTestId('filled').parentElement).toHaveAttribute('data-icon', 'active');
  expect(screen.getByTestId('outline').parentElement).toHaveAttribute('data-icon', 'idle');
  expect(screen.getByRole('link', { name: '오늘' })).toHaveAttribute('data-active');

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
  expect(screen.getByRole('link', { name: '오늘' })).not.toHaveAttribute('data-active');
  expect(css).toMatch(
    /__item:not\(\[data-active\]\) \.ds-tab-bar__icon\[data-icon='active'\],\s*\.ds-tab-bar__item\[data-active\] \.ds-tab-bar__icon\[data-icon='idle'\] \{\s*display: none;/,
  );
});
