import { render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { Glass } from './glass';

afterEach(() => {
  vi.unstubAllGlobals();
  Reflect.deleteProperty(navigator, 'userAgentData');
});

function stubChromium(supports: boolean) {
  Object.defineProperty(navigator, 'userAgentData', {
    configurable: true,
    value: { brands: [{ brand: 'Chromium' }, { brand: 'Google Chrome' }] },
  });
  vi.stubGlobal('CSS', { supports: () => supports });
}

test('renders a div with the glass class merged with className and forwards ref and props', () => {
  const ref = createRef<HTMLElement>();
  render(
    <Glass ref={ref} className="app-header" style={{ borderRadius: 20 }} aria-label="상단 메뉴">
      내용
    </Glass>,
  );
  const glass = screen.getByLabelText('상단 메뉴');
  expect(glass.tagName).toBe('DIV');
  expect(glass).toHaveClass('ds-glass', 'app-header');
  expect(glass).toHaveStyle({ borderRadius: '20px' });
  expect(ref.current).toBe(glass);
});

test('renders the requested landmark element', () => {
  render(<Glass as="nav" aria-label="탭" />);
  expect(screen.getByRole('navigation', { name: '탭' })).toHaveClass('ds-glass');
});

test('refraction is off by default even on Chromium', () => {
  stubChromium(true);
  render(<Glass aria-label="글래스" />);
  const glass = screen.getByLabelText('글래스');
  expect(glass).not.toHaveAttribute('data-refraction');
  expect(glass.style.getPropertyValue('--ds-glass-refraction')).toBe('');
  expect(document.querySelector('filter')).toBeNull();
});

test('refraction stays plain glass outside Chromium', () => {
  vi.stubGlobal('CSS', { supports: () => true });
  render(<Glass refraction aria-label="글래스" />);
  expect(screen.getByLabelText('글래스')).not.toHaveAttribute('data-refraction');
  expect(document.querySelector('filter')).toBeNull();
});

test('refraction stays plain glass when Chromium cannot use url() backdrop filters', () => {
  stubChromium(false);
  render(<Glass refraction aria-label="글래스" />);
  expect(screen.getByLabelText('글래스')).not.toHaveAttribute('data-refraction');
});

test('refraction on Chromium injects one SVG filter and points the backdrop at it', () => {
  stubChromium(true);
  const { rerender } = render(<Glass refraction aria-label="글래스" />);
  rerender(<Glass refraction aria-label="글래스" className="again" />);
  const glass = screen.getByLabelText('글래스');
  const filters = document.querySelectorAll('filter');
  expect(glass).toHaveAttribute('data-refraction');
  expect(filters).toHaveLength(1);
  expect(filters[0].querySelector('feDisplacementMap')).toBeInTheDocument();
  expect(glass.style.getPropertyValue('--ds-glass-refraction')).toBe(`url(#${filters[0].id})`);

  rerender(<Glass aria-label="글래스" />);
  expect(document.querySelector('filter')).toBeNull();
});
