import { render } from '@testing-library/react';
import { Text } from './text';

test('renders as inline text rather than a paragraph block', () => {
  const { container } = render(<Text>인라인 텍스트</Text>);

  expect(container.firstElementChild).toHaveProperty('tagName', 'SPAN');
});

test('inherits paragraph styles until a text override is supplied', () => {
  const { container } = render(
    <p style={{ color: 'rgb(1, 2, 3)', fontSize: '17px' }}>
      <Text>상속 텍스트</Text>
      <Text typography="t5" fontWeight="bold" color="rgb(4, 5, 6)">
        오버라이드 텍스트
      </Text>
    </p>,
  );

  const [inherited, overridden] = container.querySelectorAll('span');
  expect(inherited).not.toHaveAttribute('style');
  expect(overridden).toHaveStyle({
    color: 'rgb(4, 5, 6)',
    fontSize: '17px',
    fontWeight: '700',
    lineHeight: '1.5',
  });
});
