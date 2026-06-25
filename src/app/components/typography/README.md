# Typography System - Text Component

디자인 시스템의 Typography를 일관되게 사용하기 위한 `<Txt>` 컴포넌트입니다.

## 기본 사용법

```tsx
import { Txt } from './components/typography/Text';

// 기본 사용
<Txt variant="body.medium">본문 텍스트</Txt>

// 색상 지정
<Txt variant="heading.large" color="#009178">초록색 제목</Txt>

// 정렬 지정
<Txt variant="body.large" align="center">중앙 정렬</Txt>

// HTML 태그 변경
<Txt variant="heading.xlarge" as="h1">H1 제목</Txt>
```

## Variant 종류

### Heading (제목)
- `heading.xlarge` - 24px, ExtraBold, 페이지 단위 타이틀
- `heading.large` - 20px, ExtraBold, 섹션 타이틀
- `heading.medium` - 18px, ExtraBold, 콘텐츠 타이틀
- `heading.small` - 16px, ExtraBold, 본문 타이틀
- `heading.xsmall` - 14px, ExtraBold, 보조 타이틀

### Body (본문)
- `body.large` - 16px, ExtraBold/SemiBold/Medium
- `body.medium` - 14px, ExtraBold/SemiBold/Medium
- `body.small` - 12px, SemiBold/Medium

### Underline (링크)
- `underline.large` - 16px, ExtraBold/SemiBold/Medium, 밑줄
- `underline.medium` - 14px, ExtraBold/SemiBold/Medium, 밑줄
- `underline.small` - 12px, Bold/SemiBold/Medium, 밑줄

### Label (라벨)
- `label.large` - 16px, ExtraBold/SemiBold
- `label.medium` - 14px, ExtraBold/SemiBold
- `label.small` - 12px, SemiBold
- `label.xsmall` - 11px, Bold

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | TextVariant | `'body.medium'` | Typography 스타일 |
| weight | `'extrabold' \| 'bold' \| 'semibold' \| 'medium'` | variant 기본값 | 글자 두께 |
| color | string | `colors.text.primary` | 글자 색상 |
| align | `'left' \| 'center' \| 'right'` | `'left'` | 텍스트 정렬 |
| as | HTML 태그 | `'span'` | 렌더링할 HTML 요소 |
| className | string | - | 추가 CSS 클래스 |

## 편의 컴포넌트

자주 사용하는 스타일을 위한 단축 컴포넌트:

```tsx
import { H1, H2, H3, Body, Label, Link } from './components/typography/Text';

<H1>가장 큰 제목</H1>
<H2>큰 제목</H2>
<H3>중간 제목</H3>
<Body>본문 텍스트</Body>
<Label>라벨 텍스트</Label>
<Link href="#">링크 텍스트</Link>
```

## 실제 사용 예제

### Repository 카드 제목
```tsx
<Txt variant="heading.small" color={colors.text.primary}>
  {repository.name}
</Txt>
```

### 테이블 헤더
```tsx
<Txt variant="label.medium" weight="semibold" color={colors.text.secondary}>
  Repository Name
</Txt>
```

### 상태 뱃지 텍스트
```tsx
<Txt variant="label.small" weight="bold" color={colors.status.running.text}>
  Running
</Txt>
```

### 링크 텍스트
```tsx
<Txt variant="underline.medium" as="a" href="/repository/123" color={colors.primary[50]}>
  View Details
</Txt>
```

### 버튼 텍스트
```tsx
<Txt variant="body.medium" weight="semibold" color="#ffffff">
  Create Repository
</Txt>
```

## Weight 커스터마이징

variant의 기본 weight를 덮어쓸 수 있습니다:

```tsx
// body.medium의 기본 weight는 extrabold이지만 semibold로 변경
<Txt variant="body.medium" weight="semibold">
  덜 두꺼운 본문
</Txt>
```

## 색상 사용 예제

theme.ts의 색상을 활용:

```tsx
import { colors } from '../../styles/theme';

<Txt variant="heading.large" color={colors.primary[50]}>브랜드 컬러</Txt>
<Txt variant="body.medium" color={colors.text.secondary}>보조 텍스트</Txt>
<Txt variant="label.small" color={colors.gray[60]}>Gray 60</Txt>
```
