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

## 리퀴드 글래스

`.ds-glass`는 뒤 콘텐츠를 흐리게 비추는 반투명 표면입니다. **콘텐츠 위에 떠 있는 층(헤더, 탭바, FAB, 토스트)에만 쓰세요.** 카드, 리스트, 입력 필드처럼 콘텐츠 자체를 담는 곳에는 쓰지 않습니다. 겹겹이 쌓이면 글자 대비가 떨어지고, `backdrop-filter`가 많을수록 스크롤 성능도 떨어집니다.

### 토큰

| 토큰 | 라이트 | 다크 | 용도 |
|---|---|---|---|
| `--ds-glass-tint` | `--ds-surface` 62% | `--ds-surface` 70% | 반투명 배경 |
| `--ds-glass-fallback` | `var(--ds-surface)` | `var(--ds-surface)` | 블러를 끌 때 쓰는 불투명 배경 |
| `--ds-glass-blur` | `20px` | `20px` | 배경 블러 |
| `--ds-glass-saturate` | `180%` | `150%` | 배경 채도 |
| `--ds-glass-border` | `#ffffff80` | `#ffffff1f` | 테두리 |
| `--ds-glass-highlight` | `inset 0 1px 0 #ffffff99` | `inset 0 1px 0 #ffffff14` | 위쪽 반사광 |
| `--ds-glass-shadow` | `0 8px 32px #00000014` | `0 8px 32px #00000052` | 그림자 |

tint는 글자 대비를 위해 55% 아래로 낮추지 마세요. 다른 `--ds-*` 토큰처럼 테마 선택자나 요소에 직접 덮어쓸 수 있습니다.

### `.ds-glass` 클래스

앱의 Tailwind는 DS의 `ds:` 유틸리티를 만들지 않으므로 글래스는 일반 클래스로 제공합니다. `ThemeProvider` 안에서 쓰세요.

```tsx
<header className="ds-glass sticky top-0 rounded-none border-x-0 border-t-0">…</header>
```

`.ds-glass`는 `@layer components`에 있어서 앱의 Tailwind 유틸리티(`rounded-*`, `border-0`, `shadow-none` 등)나 레이어 없는 앱 CSS가 `!important` 없이 덮어씁니다. 모서리는 지정하지 않으니 필요하면 앱에서 정하세요.

### `Glass` 컴포넌트

```tsx
import { Glass } from '@yds/ui';

<Glass as="nav" className="fixed inset-x-4 bottom-4 rounded-full" aria-label="탭">
  …
</Glass>
```

| prop | 기본값 | 설명 |
|---|---|---|
| `as` | `'div'` | `'div'`, `'header'`, `'nav'`, `'footer'`, `'aside'`, `'section'` |
| `refraction` | `false` | Chromium에서만 SVG 필터로 뒤 배경을 살짝 굴절합니다. 다른 브라우저는 일반 글래스로 보입니다 |
| `className`, `style`, `ref` 등 | | 그대로 전달합니다. `className`은 `ds-glass` 뒤에 붙습니다 |

`refraction`은 마운트 후 브라우저를 확인해 켜므로 서버 렌더링 결과는 항상 일반 글래스입니다. Safari·iOS PWA·Tauri(WKWebView)·Firefox에서는 동작하지 않습니다.

### 토스트

```tsx
<ToastProvider glass>…</ToastProvider>          // 모든 토스트를 글래스로
notify('할 일을 추가했어요', { glass: true });    // 이 토스트만 글래스로
notify('저장하지 못했어요', { glass: false });    // Provider 기본값을 끄기
<Toast open position="bottom" text="…" glass />  // Toast를 직접 쓸 때
```

글래스 토스트는 흰 글자 대비를 위해 기존 토스트 색 `#333d4b`를 72% 남긴 어두운 글래스를 씁니다. 지정하지 않으면 기존 단색 토스트 그대로입니다.

### 접근성 폴백

다음 경우에는 블러 없이 `--ds-glass-fallback`(기본 `--ds-surface`, 토스트는 `#333d4b`) 불투명 배경으로 바뀝니다.

- 브라우저가 `backdrop-filter`(`-webkit-` 포함)를 지원하지 않을 때
- 사용자가 투명도 줄이기(`prefers-reduced-transparency: reduce`)를 켰을 때
- 사용자가 대비 높이기(`prefers-contrast: more`)를 켰을 때

전체 컴포넌트 API와 예제는 [문서 저장소 README](https://github.com/kimyoungjin98/app-ui-docs#readme)를 참고하세요.
