# @yds/ui

Forma의 React UI 컴포넌트와 디자인 토큰 패키지입니다. React 19 및 React DOM 19가 필요합니다.

이 저장소는 npm으로 배포하지 않습니다. UI 소스를 사용할 프로젝트에 Git submodule로 추가한 뒤, 같은 pnpm workspace에서 `@yds/ui: workspace:*`로 연결하세요.

```bash
git submodule add git@github.com:kimyoungjin98/app-ui.git packages/ui
git submodule update --init --recursive
pnpm install
```

## 테마 설정

컴포넌트와 스타일을 함께 가져오세요. Tailwind 설정은 필요하지 않습니다.

```tsx
import { useState } from 'react';
import { Button, ThemeProvider } from '@yds/ui';
import '@yds/ui/styles.css';
import './theme.css';

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  return (
    <ThemeProvider className="brand-theme" theme={theme}>
      <Button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        {theme === 'light' ? '다크 모드' : '라이트 모드'}
      </Button>
    </ThemeProvider>
  );
}
```

`ThemeProvider`의 기본 테마는 `light`입니다. 다크 테마에는 `theme="dark"`를 사용하고, 실행 중 전환하려면 상태값을 `theme`에 전달하세요. 기본 primary는 검정 계열 `#191f28`이고 hover에서는 `#000000`으로 어두워집니다. 브랜드 색상은 `style`의 `--ds-*` CSS 변수로 설정할 수 있습니다.

`theme.css`에서 라이트·다크 팔레트를 각각 지정할 수 있습니다. 아래 보라색 팔레트는 사용자 지정 예제입니다. 앱 CSS는 `@yds/ui/styles.css` 다음에 import하세요.

```css
[data-ds-root].brand-theme[data-theme='light'] {
  --ds-primary: #6d28d9;
  --ds-primary-hover: #5b21b6;
  --ds-on-primary: #ffffff;
  --ds-primary-soft: #f3e8ff;
  --ds-primary-text: #5b21b6;
  --ds-canvas: #faf9fc;
  --ds-surface: #ffffff;
  --ds-content: #211a2e;
}

[data-ds-root].brand-theme[data-theme='dark'] {
  --ds-primary: #a78bfa;
  --ds-primary-hover: #8b5cf6;
  --ds-on-primary: #211336;
  --ds-primary-soft: #302348;
  --ds-primary-text: #d8b4fe;
  --ds-canvas: #121018;
  --ds-surface: #1d1925;
  --ds-content: #f6f3fb;
}

[data-ds-root].brand-theme {
  --ds-font-family: 'Pretendard Variable', Pretendard, sans-serif;
  --ds-radius-md: 16px;
  --ds-shadow-card: 0 4px 16px #00000014;
  background: var(--ds-canvas);
}
```

`--ds-muted`, `--ds-border`, `--ds-danger`, `--ds-success`, `--ds-focus`로 나머지 색상을 조정합니다. 입력 필드는 `--ds-field-*`, 밝은 버튼은 `--ds-button-light-*`를 사용합니다. 글꼴·모서리·그림자 외에 `--ds-duration`, `--ds-ease`, `--ds-layer-dialog`, `--ds-layer-toast`도 설정할 수 있습니다. 전체 토큰과 기본값은 [토큰 파일](./src/tokens.css), 적용 예제는 [테마와 브랜드 안내](https://github.com/kimyoungjin98/app-ui-docs#테마와-브랜드)를 참고하세요.

전체 컴포넌트 API와 예제는 [문서 저장소 README](https://github.com/kimyoungjin98/app-ui-docs#readme)를 참고하세요.
