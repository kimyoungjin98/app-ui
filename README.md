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

`.ds-glass`는 뒤 콘텐츠를 흐리게 비추는 반투명 표면입니다. iOS 26 Liquid Glass처럼 **콘텐츠 위에 떠 있는 내비게이션·컨트롤·오버레이 층에만** 씁니다. 콘텐츠 자체(카드, 리스트, 본문, 입력 필드 본체)는 불투명하게 둡니다.

### 디자인 규칙

**층 구분**

- 글래스는 콘텐츠 위에 뜨는 층입니다. 탭바, 상단 바와 떠 있는 버튼, 토스트, 다이얼로그, 떠 있는 검색 필드, FAB에 씁니다.
- 콘텐츠 층(Card, ListRow, 본문, 입력 필드 본체, 설정 목록)에는 쓰지 않습니다. 글래스가 콘텐츠를 담으면 층의 구분이 사라지고 글자 대비가 떨어집니다.
- 글래스 위에 글래스를 겹치지 않습니다. 탭바 안의 선택 표시처럼 같은 컴포넌트 안에서 밝기만 다른 렌즈(`--ds-glass-indicator`)는 예외입니다.

**형태**

- 떠 있는 요소는 알약(`rounded-full`)이나 원형으로 만들고 화면 가장자리에서 여백을 둡니다. 탭바는 좌우 16px, 아래 `max(12px, safe-area)`, 상단 바는 좌우 12px, 위 `max(8px, safe-area)`입니다.
- 아이콘만 있는 떠 있는 버튼은 지름 44px 원형 글래스(`IconButton variant="glass"`, `size`를 빼거나 `size="large"`)입니다. 링크면 `render`로 링크 요소를 넘깁니다.
- 하단 탭은 아이콘만으로 뜻이 분명할 때만 라벨을 숨깁니다(`labelVisibility="hidden"`). 라벨은 화면에서만 숨고 접근 이름으로 남으므로 항상 넘깁니다. 선택한 탭은 더 진한 렌즈와 채운 아이콘(`activeIcon`)으로 구분합니다.

**색**

- 글래스 자체에 브랜드 색을 칠하지 않습니다. 선택·강조는 렌즈의 밝기, 글자 굵기, `content`/`muted` 색 차이로 표현합니다. 라벨 없는 탭바는 비선택 아이콘도 `content` 색이고, 렌즈와 채운 아이콘으로만 선택을 구분합니다.
- `glass-prominent`(primary 틴트 글래스)는 **화면당 주요 동작 1개**에만 씁니다. 예: 떠 있는 상단 바의 "완료", 시트의 "저장".
- 화면 아래 고정 CTA처럼 콘텐츠 흐름 안의 주요 버튼은 글래스로 만들지 않고 기존 `fill` 버튼을 씁니다.

**모션**

- 상태가 바뀌면 페이드보다 형태를 옮깁니다. 탭을 바꾸면 선택 렌즈가 미끄러져 이동합니다.
- 형태 이동에는 `--ds-ease-spring`과 `--ds-duration-slide`를 씁니다. 누르는 동안 글래스 요소는 살짝 커집니다(약 1.06배).
- `prefers-reduced-motion: reduce`이면 `--ds-duration`과 `--ds-duration-slide`가 0ms가 되어 이동 없이 바로 바뀌고, 누름 확대도 꺼집니다.

**접근성**

- `--ds-glass-tint`는 글자 대비를 위해 55% 아래로 낮추지 마세요. 폼이나 긴 글이 있는 표면은 `--ds-glass-tint-strong`(88~90%)을 씁니다.
- `backdrop-filter`가 없거나 투명도 줄이기·대비 높이기를 켠 경우 모든 글래스 표면은 불투명 폴백으로 바뀝니다([접근성 폴백](#접근성-폴백)).
- 떠 있는 컨트롤의 터치 영역은 44px 이상입니다.

**성능**

- 한 화면에 보이는 글래스 요소는 2~3개(예: 상단 바, 탭바, 토스트)로 제한합니다. `backdrop-filter`는 스크롤할 때마다 뒤 영역을 다시 그립니다.
- 저사양 기기(`navigator.deviceMemory`가 4GB 이하, Chromium만 제공)에서는 `ThemeProvider`가 `data-glass="lite"`를 붙여 블러를 20px에서 12px로, 채도를 낮추고 탭바 렌즈의 굴절을 끕니다. Safari·iOS는 이 값을 제공하지 않아 항상 일반 글래스입니다.
- `NavigationBar variant="floating"`의 스크롤 가장자리 블러는 스크롤했을 때(`data-scrolled`)만 켭니다. 맨 위에서는 보이지 않는데도 화면 폭 전체의 `backdrop-filter`가 스크롤마다 다시 그려지기 때문입니다.
- 화면 대부분을 덮는 큰 글래스는 만들지 않습니다. 다이얼로그는 예외이고, 그래서 dimmer에는 블러를 넣지 않았습니다.

### 어디에 쓰고 어디에 안 쓰는가

| 컴포넌트 | 글래스 | 기본값 | 비고 |
|---|---|---|---|
| `TabBar` | 쓴다 | 항상 | 떠 있는 알약 + 미끄러지는 선택 렌즈 |
| `NavigationBar` | 쓴다 | 항상 | `bar`: 바 전체가 글래스, `floating`: 바 없이 글래스 버튼만 |
| `Dialog`, `ConfirmDialog`, `AlertDialog`, `MessageDialog` | 쓴다 | **기본 적용** | 메시지 다이얼로그 tint 80%, custom `Dialog`는 `--ds-glass-tint-strong` |
| `Toast` | 선택 | 끔 | `glass` 옵션 |
| `Button`, `IconButton` | 선택 | 끔 | `variant="glass"`, `variant="glass-prominent"` |
| `SearchField` | 선택 | 끔 | 콘텐츠 위에 떠 있을 때 `glass` |
| `Switch` | 누르는 동안만 | 항상 | thumb이 커지며 글래스 렌즈가 됨 |
| `SegmentedControl` | 선택이 바뀌는 동안만 | 항상 | 트랙·thumb은 불투명(다이얼로그 안에서도 글래스를 겹치지 않음), 바뀔 때 `TabBar`와 같은 렌즈가 떠서 이동 |
| 데스크탑 사이드바 | 선택 | | 새 컴포넌트 없이 `<Glass as="aside">`로 만듭니다 |
| `Card`, `ListRow`, `TextField`, `Checkbox`, `Top`, `Result`, 본문 | 쓰지 않는다 | | 콘텐츠 층 |

### 토큰

| 토큰 | 라이트 | 다크 | 용도 |
|---|---|---|---|
| `--ds-glass-tint` | `--ds-surface` 62% | `--ds-surface` 70% | 반투명 배경 |
| `--ds-glass-tint-strong` | `--ds-surface` 88% | `--ds-surface` 90% | 폼·긴 글이 있는 글래스(custom `Dialog`) |
| `--ds-glass-fallback` | `var(--ds-surface)` | `var(--ds-surface)` | 블러를 끌 때 쓰는 불투명 배경 |
| `--ds-glass-blur` | `20px` | `20px` | 배경 블러 |
| `--ds-glass-saturate` | `180%` | `150%` | 배경 채도 |
| `--ds-glass-border` | `#ffffff80` | `#ffffff1f` | 테두리 |
| `--ds-glass-highlight` | `inset 0 1px 0 #ffffff99` | `inset 0 1px 0 #ffffff14` | 위쪽 반사광 |
| `--ds-glass-shadow` | `0 8px 32px #00000014` | `0 8px 32px #00000052` | 그림자 |
| `--ds-glass-indicator` | `#191f2814` | `#ffffff24` | 탭바 선택 렌즈 |
| `--ds-glass-indicator-strong` | `#191f281a` | `#ffffff33` | 라벨 없는 탭바(`labelVisibility="hidden"`)의 선택 렌즈 |
| `--ds-glass-indicator-highlight` | `inset 0 1px 0 #ffffff80` | `inset 0 1px 0 #ffffff29` | 선택 렌즈 반사광 |
| `--ds-glass-indicator-fallback` | `var(--ds-subtle)` | `var(--ds-subtle)` | 폴백일 때 선택 렌즈 |
| `--ds-glass-prominent-tint` | `#1550b8d9` | 같음 | `glass-prominent` 버튼 배경 |
| `--ds-glass-prominent-fallback` | `#1550b8` | 같음 | `glass-prominent` 폴백 |
| `--ds-dialog-dimmer` | `#00000040` | `#00000066` | 다이얼로그 뒤 dimmer |
| `--ds-ease-spring` | `cubic-bezier(0.34, 1.36, 0.64, 1)` | 같음 | 형태 이동 easing |
| `--ds-duration-slide` | `380ms` | 같음(reduced motion 0ms) | 형태 이동 시간 |
| `--ds-layer-tab-bar` | `40` | | 탭바 z-index |
| `--ds-layer-navigation-bar` | `30` | | 상단 바 z-index |

`--ds-glass-prominent-tint`는 primary(`#3182f6`)보다 어둡습니다. `#3182f6` 위 흰 글자는 불투명이어도 대비가 3.7:1이라, 흰 배경 위에서도 4.5:1을 넘도록 `#1550b8` 85%를 씁니다. 브랜드 색을 바꾸면 이 토큰도 같은 기준으로 바꾸세요. 다른 `--ds-*` 토큰처럼 테마 선택자나 요소에 직접 덮어쓸 수 있습니다.

### `.ds-glass` 클래스

앱의 Tailwind는 DS의 `ds:` 유틸리티를 만들지 않으므로 글래스는 일반 클래스로 제공합니다. `ThemeProvider` 안에서 쓰세요.

```tsx
<header className="ds-glass sticky top-0 rounded-none border-x-0 border-t-0">…</header>
```

`.ds-glass`와 아래 컴포넌트의 `.ds-*` 클래스는 `@layer components`에 있어서 앱의 Tailwind 유틸리티(`rounded-*`, `border-0`, `shadow-none`, `lg:hidden` 등)나 레이어 없는 앱 CSS가 `!important` 없이 덮어씁니다. 모서리는 지정하지 않으니 필요하면 앱에서 정하세요.

### `Glass` 컴포넌트

```tsx
import { Glass } from '@yds/ui';

// 데스크탑 사이드바: 화면 끝에서 떨어진 글래스 패널
<Glass as="aside" className="fixed inset-y-3 left-3 hidden w-64 rounded-[28px] p-3 lg:block">
  …
</Glass>
```

| prop | 기본값 | 설명 |
|---|---|---|
| `as` | `'div'` | `'div'`, `'header'`, `'nav'`, `'footer'`, `'aside'`, `'section'` |
| `refraction` | `false` | Chromium에서만 SVG 필터로 뒤 배경을 살짝 굴절합니다. 다른 브라우저는 일반 글래스로 보입니다 |
| `className`, `style`, `ref` 등 | | 그대로 전달합니다. `className`은 `ds-glass` 뒤에 붙습니다 |

`refraction`은 마운트 후 브라우저를 확인해 켜므로 서버 렌더링 결과는 항상 일반 글래스입니다. Safari·iOS PWA·Tauri(WKWebView)·Firefox에서는 동작하지 않습니다.

### `TabBar`

화면 아래에 떠 있는 알약형 글래스 탭바입니다. 선택한 탭 아래에 더 밝은 글래스 렌즈가 깔리고, 탭을 바꾸면 렌즈가 스프링으로 미끄러집니다. 라우터에 의존하지 않으므로 활성 탭은 앱이 정해 `active`로 넘깁니다.

```tsx
'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { TabBar } from '@yds/ui';

export function AppTabBar() {
  const pathname = usePathname();
  return (
    <TabBar aria-label="주요 메뉴" className="lg:hidden">
      {tabs.map((tab) => (
        <TabBar.Item
          key={tab.href}
          icon={<tab.Icon />}
          label={tab.label}
          active={pathname.startsWith(tab.href)}
          render={<Link href={tab.href} />}
        />
      ))}
    </TabBar>
  );
}
```

| `TabBar` prop | 기본값 | 설명 |
|---|---|---|
| `aria-label` | 필수 | 내비게이션 이름. 번역된 문자열을 넘기세요 |
| `position` | `'fixed'` | `'fixed'`: 화면 아래에 띄웁니다. `'static'`: 배치를 앱이 정합니다 |
| `maxWidth` | `480` | 알약의 최대 너비(`number`는 px) |
| `barClassName` | | 글래스 알약(`.ds-tab-bar__bar`)에 붙일 클래스 |
| `labelVisibility` | `'visible'` | `'hidden'`: 아이콘만 보입니다. 라벨은 화면에서만 숨기고(sr-only) 링크의 접근 이름으로 남습니다. 아이콘 26px, 바 높이 60px, 렌즈는 `--ds-glass-indicator-strong`, 비선택 아이콘은 `content` 색입니다 |
| `className`, `style`, `ref` 등 | | `<nav>`에 전달합니다 |

| `TabBar.Item` prop | 기본값 | 설명 |
|---|---|---|
| `icon` | 필수 | 아이콘(라벨이 보이면 24px, 숨기면 26px 칸). 스크린 리더에서는 숨깁니다 |
| `activeIcon` | | 선택했을 때 `icon` 대신 보일 아이콘. 예: 채운 아이콘 |
| `label` | 필수 | 아이콘 아래 작은 라벨이자 접근 이름. `labelVisibility="hidden"`이어도 꼭 넘기세요. 번역된 문자열을 넘기세요 |
| `active` | `false` | 선택 여부. `aria-current="page"`가 붙습니다(`aria-current`로 값 변경 가능) |
| `render` | `<a>` | 대신 렌더할 요소. 예: `render={<Link href="/today" />}`, `render={<button type="button" onClick={…} />}` |
| `href` 등 `<a>` 속성 | | `<a>` 또는 `render` 요소에 전달합니다 |

- `TabBar.Item`은 정적 하위 컴포넌트입니다. 이 패키지는 `'use client'`를 선언하지 않으므로 `TabBar`는 **client component 안에서만** 쓰세요. 서버 컴포넌트에서는 `TabBar.Item` 속성에 접근할 수 없습니다. `TabBarItem`으로도 export합니다.
- 탭을 바꾸면 iOS 26 탭바처럼 투명한 유리 렌즈(`.ds-tab-bar__lens`)가 탭 위로 떠올라 새 탭으로 이동하고, 도착하면 내려앉아 평평한 선택 렌즈로 돌아갑니다. 위치와 떠오름을 스프링 두 개로 매 프레임 계산하므로, 속도만큼 이동 방향으로 늘어나고 내려앉을 때 살짝 출렁입니다. 확대된 모습은 약 0.35초 보이고, 그동안 `<nav>`에 `data-moving`이 붙습니다. 탭바 전체는 누르고 있는 동안에만(터치·클릭) 1.015배로 살짝 부풉니다.
- 렌즈는 색을 채우지 않습니다. 렌즈 아래의 실제 탭은 mask로 가리고, 렌즈 안에 탭 목록 사본(`inert`, `aria-hidden`)을 그립니다. 렌즈는 1.24배까지 커지고 안의 아이콘은 1.12배로 보이며, 지나가는 아이콘은 모두 `activeIcon`으로 보입니다. 그래서 `icon`과 `activeIcon`은 항상 둘 다 DOM에 있고 CSS가 하나만 보여 줍니다.
- Chromium에서는 SVG displacement 필터로 렌즈 가장자리에서 아이콘이 휘고 색수차가 생깁니다. Safari·iOS PWA·Tauri(WKWebView)·Firefox에서는 휘는 효과 없이 확대와 움직임만 보입니다.
- 렌즈의 테두리·빛·그림자는 `--ds-glass-lens-fill`, `--ds-glass-lens-shadow` 토큰입니다(라이트·다크 값이 다릅니다).
- 처음 위치를 잡을 때, 크기가 바뀔 때, 동작 줄이기(`prefers-reduced-motion`)에서는 방울이 뜨지 않고 선택 렌즈만 옮겨집니다.
- 렌즈 이동은 `transform`이 아니라 `translate` 속성으로 합니다. `scale`은 `transform` 뒤에 적용돼 `translateX` 거리까지 키우기 때문입니다.
- 렌즈 위치는 활성 탭의 크기를 재서 정합니다. 서버 렌더링이나 측정 전에는 활성 탭 자체에 같은 렌즈 배경을 그려 깜빡임이 없고, 처음 위치는 애니메이션 없이 놓습니다.
- 활성 탭은 `content` 색, 나머지는 `muted` 색입니다(`labelVisibility="hidden"`이면 모두 `content`). 탭 하나의 높이는 52px(라벨을 숨기면 50px)입니다.
- **콘텐츠 하단 여백**: 탭바가 콘텐츠를 가리지 않도록 스크롤 영역 아래에 `padding-bottom: calc(78px + max(12px, env(safe-area-inset-bottom)))`를 주세요. 탭바 높이 62px + 아래 여백 + 16px 숨 쉴 공간입니다. 라벨을 숨기면 탭바가 60px이라 `76px`입니다.

아이콘만 쓰는 탭바:

```tsx
<TabBar aria-label="주요 메뉴" labelVisibility="hidden">
  <TabBar.Item
    icon={<HomeIcon />}
    activeIcon={<HomeIcon fill="currentColor" />}  // 선택하면 채운 아이콘
    label="오늘"                                     // 보이지 않지만 접근 이름으로 남는다
    active
    render={<Link href="/" />}
  />
</TabBar>
```

아이콘만으로 뜻이 분명하고(홈·검색·캘린더처럼 널리 쓰는 모양) 탭이 5개 이하일 때만 라벨을 숨기세요.

덮어쓸 수 있는 클래스와 변수:

| 이름 | 대상 |
|---|---|
| `.ds-tab-bar` | `<nav>`. `--ds-tab-bar-inset`(좌우 여백 16px), `--ds-tab-bar-bottom`(아래 여백), `--ds-tab-bar-max-width`, `--ds-tab-bar-item-color`(비선택 탭 색), `--ds-tab-bar-item-active-color`(선택 탭 색), `--ds-tab-bar-indicator`(렌즈 색) |
| `.ds-tab-bar__bar` | 글래스 알약 |
| `.ds-tab-bar__item` | 탭 링크·버튼 |
| `.ds-tab-bar__icon`, `.ds-tab-bar__label` | 아이콘·라벨 |
| `.ds-tab-bar__indicator` | 선택 렌즈 |

### `SegmentedControl`

몇 개(2~5개) 중 하나를 그 자리에서 고르는 컨트롤입니다. 보기 전환이나 종류 선택에 씁니다. 트랙과 선택 thumb은 불투명이라 콘텐츠 안이나 글래스 다이얼로그 안에 두어도 글래스가 겹치지 않고, 선택이 바뀌면 `TabBar`와 같은 맑은 글래스 렌즈가 떠서 새 항목으로 옮겨 갑니다(같은 `useGlassLens` 구현).

```tsx
import { SegmentedControl } from '@yds/ui';

<SegmentedControl aria-label="종류" value={kind} onValueChange={setKind}>
  <SegmentedControl.Item value="task">할 일</SegmentedControl.Item>
  <SegmentedControl.Item value="routine">루틴</SegmentedControl.Item>
  <SegmentedControl.Item value="mindset">다짐</SegmentedControl.Item>
</SegmentedControl>;
```

- `radiogroup` + `radio`입니다. Tab은 선택한 항목에만 멈추고, 화살표·Home·End로 옮기면 선택도 함께 바뀝니다(끝에서 처음으로 돌아가고 비활성 항목은 건너뜀).
- 폭은 부모를 채우고 항목은 같은 너비로 나눕니다. 높이는 44px(항목 38px + 안쪽 여백)입니다.
- `value`의 타입은 `onValueChange`로 그대로 돌아옵니다(`SegmentedControl<'task' | 'routine'>`).
- `SegmentedControl.Item`은 정적 하위 컴포넌트라 **client component 안에서만** 쓰세요. `SegmentedControlItem`으로도 export합니다.

| 이름 | 대상 |
|---|---|
| `.ds-segmented-control` | 트랙. `--ds-segmented-control-track`, `--ds-segmented-control-thumb`, `--ds-segmented-control-thumb-shadow` |
| `.ds-segmented-control__item` | 항목 버튼 |
| `.ds-segmented-control__indicator` | 선택 thumb |

### `NavigationBar`

화면 위에 떠 있는 상단 바입니다. 왼쪽에 뒤로 가기·브랜드, 가운데에 제목, 오른쪽에 동작을 둡니다.

```tsx
<NavigationBar
  className="lg:hidden"
  leading={<IconButton aria-label="뒤로" variant="glass" onClick={back}><BackIcon /></IconButton>}
  title="오늘"
  trailing={<IconButton aria-label="할 일 추가" variant="glass"><PlusIcon /></IconButton>}
/>

<NavigationBar
  variant="floating"
  leading={<BrandMark />}
  title="딸깍 일정 관리"            // 글래스 제목 카드
  subtitle="오늘 할 일 3개"          // 선택. 카드 안 두 번째 줄
  trailing={
    <>
      <IconButton aria-label="알림" variant="glass" size="large"><BellIcon /></IconButton>
      <IconButton aria-label="설정" variant="glass" size="large" render={<Link href="/settings" />}>
        <SettingsIcon />
      </IconButton>
    </>
  }
/>
```

| prop | 기본값 | 설명 |
|---|---|---|
| `variant` | `'bar'` | `'bar'`: 슬롯 전체를 글래스 알약 하나에 담습니다. `'floating'`: 바 배경 없이 제목은 글래스 카드, 버튼은 각각 글래스로 떠 있고, 스크롤하면 그 뒤로 지나가는 콘텐츠가 흐려지며 배경색으로 페이드됩니다 |
| `position` | `'sticky'` | `'sticky'`, `'fixed'`, `'static'` |
| `leading`, `title`, `trailing` | | 왼쪽·제목·오른쪽 슬롯. 문자열은 번역된 값을 넘기세요 |
| `subtitle` | | `floating` 제목 카드의 두 번째 줄(`muted` 색). `bar`에서는 보이지 않습니다 |
| `scrolled` | 창 스크롤 | 스크롤 여부. 창이 아닌 요소가 스크롤되면 앱이 넘기세요 |

`bar` 안에는 글래스 버튼을 넣지 말고 `variant="ghost"` 버튼을 쓰세요(글래스 위 글래스 금지). `floating`에서는 버튼마다 `variant="glass"`를 씁니다. 덮어쓸 수 있는 클래스: `.ds-navigation-bar`(`--ds-navigation-bar-inset`, `--ds-navigation-bar-top`, `--ds-navigation-bar-max-width`, `--ds-navigation-bar-fade`, `--ds-navigation-bar-edge-blur`), `.ds-navigation-bar__bar`, `__leading`, `__title`, `__title-card`, `__title-text`, `__subtitle`, `__trailing`.

`floating` 동작:

- 제목 카드는 글자 길이만큼만 넓고, 자리가 모자라면 줄어들며 말줄임(…)됩니다. 오른쪽 버튼이 많아 제목 칸이 96px 이하가 되면(글자 네 자 정도도 못 보일 때) 카드를 숨기고 `leading`(브랜드)만 남깁니다. 버튼은 숨기지 않습니다.
- 스크롤 가장자리는 바 뒤의 형제 레이어(`::before`)에 `backdrop-filter: blur()`와 아래로 투명해지는 `mask-image`를 줍니다. 조상 요소에 `backdrop-filter`·`mask`·`opacity < 1`가 있으면 안쪽 글래스가 뒤 페이지를 비추지 못하므로, 바나 그 조상에는 이런 속성을 주지 마세요. 블러를 쓸 수 없거나 투명도 줄이기·대비 높이기를 켜면 예전처럼 배경색 그라데이션만 남습니다.

### 버튼

```tsx
<IconButton aria-label="검색" variant="glass" size="large"><SearchIcon /></IconButton>  // 44px 원형 글래스
<IconButton aria-label="설정" variant="glass" size="large" render={<Link href="/settings" />}>  // 링크
  <SettingsIcon />
</IconButton>
<Button variant="glass" size="medium">편집</Button>
<Button variant="glass-prominent" size="medium">완료</Button>             // 화면당 1개
```

글래스 `IconButton`은 항상 원형이고 `size`가 지름을 정합니다: `small` 32px, `medium` 38px, `large` 44px(떠 있는 버튼 표준, `size`를 빼도 같음), `xlarge` 56px. 글래스 `large`는 일반 `Button` large(48px)와 다릅니다.

`render`에 `<Link href />`나 `<a href />`를 넘기면 `<button>` 대신 그 요소로 그리고, 클래스·속성·children을 합칩니다(`TabBar.Item`의 `render`와 같은 방식). `disabled`·`loading`이면 `aria-disabled`와 `tabIndex={-1}`을 붙이고 클릭을 막습니다. 글래스 버튼은 `position: relative`라 안 읽은 수 같은 배지를 children에 `absolute`로 넣어 모서리에 얹을 수 있습니다(앱의 `fixed`·`absolute` 클래스가 우선합니다).

`glass`는 `content` 색 글자, `glass-prominent`는 primary 틴트 위 흰 글자입니다. 두 variant는 `color`를 무시합니다. 누르면 줄어드는 대신 스프링으로 살짝 커집니다. 기존 variant의 기본값과 모양은 그대로입니다.

### 다이얼로그

`Dialog`, `ConfirmDialog`, `AlertDialog`, `MessageDialog`는 **기본으로 글래스**입니다. 메시지 다이얼로그는 `--ds-surface` 80%, 폼이 들어가는 custom `Dialog`는 `--ds-glass-tint-strong`을 씁니다. dimmer는 `--ds-dialog-dimmer`로 옅어졌고, 열고 닫을 때 투명도가 아니라 색을 페이드합니다(조상 요소의 opacity가 1보다 작으면 글래스가 뒤 페이지를 비추지 못합니다). 폴백 조건에서는 예전처럼 `--ds-surface` 단색으로 보입니다.

custom `Dialog`는 다이얼로그 전체가 스크롤되고, 제목과 닫기 버튼 줄(`.ds-dialog__header`)은 스크롤 상자 위에 sticky로 붙어 늘 보입니다. 헤더는 불투명 `--ds-surface`라 지나가는 내용이 비치지 않고, 아래 12px은 내용 쪽으로 페이드됩니다. 헤더는 다이얼로그 여백까지 덮도록 음수 margin을 쓰므로, 앱에서 다이얼로그 padding을 바꾸면(예: 모바일 전체 화면, safe area) 같은 값을 `--ds-dialog-pad-top`·`--ds-dialog-pad-x`(기본 24px)로 넘깁니다.

### 다이얼로그 헤더 버튼과 ActionMenu

custom `Dialog` 헤더의 닫기 버튼 왼쪽에 버튼을 넣으려면 다이얼로그 내용 안 어디서든 `DialogActions`로 감쌉니다(포털로 헤더에 그립니다). 헤더의 버튼은 `.ds-dialog__header-actions` 안에 있고, 닫기 버튼은 `.ds-dialog__close`입니다.

`ActionMenu`는 버튼 하나 뒤에 동작 몇 개를 모읍니다. 1024px 이상에서는 버튼 아래 드롭다운, 그보다 좁으면 아래에서 올라오는 액션 시트(취소 버튼 포함)로 보입니다(`mode`로 고정 가능). 둘 다 다이얼로그 위(`--ds-layer-menu`, 55)에 뜨는 글래스입니다. 항목을 고르면 메뉴를 먼저 닫고 `onSelect`를 불러서, 그 안에서 확인 다이얼로그를 열어도 됩니다.

```tsx
<DialogActions>
  <ActionMenu
    trigger={<IconButton aria-label="더보기" size="small"><MoreHorizontal /></IconButton>}
    items={[
      { label: '복제하기', onSelect: duplicate },
      { label: '삭제하기', onSelect: remove, tone: 'danger' },
    ]}
  />
</DialogActions>
```

### 토스트

```tsx
<ToastProvider glass>…</ToastProvider>          // 모든 토스트를 글래스로
notify('할 일을 추가했어요', { glass: true });    // 이 토스트만 글래스로
notify('저장하지 못했어요', { glass: false });    // Provider 기본값을 끄기
<Toast open position="bottom" text="…" glass />  // Toast를 직접 쓸 때
```

글래스 토스트는 흰 글자 대비를 위해 기존 토스트 색 `#333d4b`를 72% 남긴 어두운 글래스를 씁니다. 지정하지 않으면 기존 단색 토스트 그대로입니다.

### 검색 필드와 스위치

- `<SearchField glass fixed />`: 콘텐츠 위에 떠 있는 글래스 알약 검색 필드입니다. `fixed`와 함께 쓰면 뒤의 흰 띠가 사라집니다.
- `Switch`: 누르는 동안 thumb이 커지며 투명한 글래스 렌즈가 됩니다. 놓으면 원래 흰 thumb으로 돌아옵니다.

### 접근성 폴백

다음 경우에는 블러 없이 `--ds-glass-fallback`(기본 `--ds-surface`, 토스트는 `#333d4b`, `glass-prominent`는 `#1550b8`) 불투명 배경으로 바뀝니다. 탭바 선택 렌즈는 `--ds-glass-indicator-fallback`, 스위치 렌즈는 흰색이 됩니다.

- 브라우저가 `backdrop-filter`(`-webkit-` 포함)를 지원하지 않을 때
- 사용자가 투명도 줄이기(`prefers-reduced-transparency: reduce`)를 켰을 때
- 사용자가 대비 높이기(`prefers-contrast: more`)를 켰을 때

전체 컴포넌트 API와 예제는 [문서 저장소 README](https://github.com/kimyoungjin98/app-ui-docs#readme)를 참고하세요.
