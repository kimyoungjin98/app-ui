import { render, screen } from '@testing-library/react';
import { Paragraph } from './paragraph';

test('uses the rise typography, alignment and line clamp API', () => {
  render(
    <Paragraph typography="t2" fontWeight="bold" textAlign="center" ellipsisAfterLines={2.8}>
      긴 문장을 두 줄로 표시해요
    </Paragraph>,
  );

  expect(screen.getByText('긴 문장을 두 줄로 표시해요')).toHaveStyle({
    'font-size': '24px',
    'line-height': '32px',
    'font-weight': '700',
    'text-align': 'center',
    display: '-webkit-box',
    overflow: 'hidden',
  });
  const paragraph = screen.getByText('긴 문장을 두 줄로 표시해요');
  expect(paragraph.style.webkitBoxOrient).toBe('vertical');
  expect(paragraph.style.webkitLineClamp).toBe('2');
});

test('composes inline text and an icon inside a paragraph', () => {
  render(
    <Paragraph typography="t4">
      기본 문장
      <Paragraph.Text typography="t5" fontWeight="semibold" color="success">
        강조 문장
      </Paragraph.Text>
      <Paragraph.Icon name="lucide:check" typography="t4" id="paragraph-icon" />
    </Paragraph>,
  );

  const text = screen.getByText('강조 문장');
  expect(text.tagName).toBe('SPAN');
  expect(text).toHaveStyle({ 'font-size': '14px', 'font-weight': '600', color: 'var(--success)' });
  const icon = document.getElementById('paragraph-icon')!;
  expect(icon.parentElement?.tagName).toBe('P');
  expect(icon).toHaveStyle({ width: '16px', height: '16px', 'font-size': '16px' });
  expect(icon.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  expect((icon.firstElementChild as HTMLElement).style.getPropertyValue('--icon-url')).toContain(
    'https://api.iconify.design/lucide/check.svg',
  );
});

test('inherits typography by default and preserves native paragraph attributes', () => {
  render(
    <Paragraph role="heading" aria-level={2} id="title">
      제목
    </Paragraph>,
  );
  const title = screen.getByRole('heading', { level: 2, name: '제목' });
  expect(title.tagName).toBe('P');
  expect(title).toHaveAttribute('id', 'title');
  expect(title.style.fontSize).toBe('');
  expect(title.style.fontWeight).toBe('');
});
