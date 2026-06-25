# Repository Management System - Component Structure

이 프로젝트는 Repository 관리 시스템을 위한 React 컴포넌트들로 구성되어 있습니다.

## 폴더 구조

```
src/app/
├── components/
│   ├── common/              # 공통 컴포넌트
│   │   ├── Button.tsx       # 버튼 컴포넌트 (Primary, Secondary, Action)
│   │   ├── Sidebar.tsx      # 사이드바 네비게이션
│   │   ├── PageHeader.tsx   # 페이지 헤더 (제목, 검색, 필터)
│   │   └── index.ts         # 통합 export
│   │
│   ├── layout/              # 레이아웃 컴포넌트
│   │   ├── MainLayout.tsx   # 메인 레이아웃 (Sidebar + Content)
│   │   └── index.ts         # 통합 export
│   │
│   ├── repository/          # Repository 관련 컴포넌트
│   │   ├── RepositoryList.tsx          # Repository 목록 (카드 그리드)
│   │   ├── RepositoryCard.tsx          # Repository 카드
│   │   ├── index.ts                    # 통합 export
│   │   └── (기존 파일들 참조)
│   │       ├── RepositoryDetail.tsx
│   │       ├── CreateRepository.tsx
│   │       ├── VersionManagement.tsx
│   │       └── ZipUploadManagement.tsx
│   │
│   └── figma/               # Figma 관련 컴포넌트
│
├── styles/
│   └── theme.ts             # 공통 스타일 테마 (colors, spacing, etc.)
│
└── App.tsx                  # 메인 앱 컴포넌트
```

## 사용 방법

### 1. 공통 컴포넌트 사용

```tsx
import { Button, Sidebar, PageHeader } from './components/common';

// Button 사용
<Button variant="primary" onClick={handleClick}>
  Create Repository
</Button>

<Button variant="secondary">
  Cancel
</Button>
```

### 2. 레이아웃 사용

```tsx
import { MainLayout } from './components/layout';

function MyPage() {
  return (
    <MainLayout activeNav="dashboard">
      {/* 페이지 내용 */}
    </MainLayout>
  );
}
```

### 3. Repository 컴포넌트 사용

```tsx
import { RepositoryList, RepositoryCard } from './components/repository';

// 전체 목록 페이지
<RepositoryList 
  onCreateNew={handleCreate}
  onSelectRepository={handleSelect}
/>

// 개별 카드
<RepositoryCard
  name="backend-api"
  description="Core API service"
  source="git"
  lastUpdated="2 hours ago"
  latestVersion="v1.4.2"
  onClick={handleClick}
/>
```

### 4. 스타일 테마 사용

```tsx
import { colors, spacing, borderRadius } from './styles/theme';
import styled from 'styled-components';

const MyComponent = styled.div`
  background-color: ${colors.primary};
  padding: ${spacing.lg};
  border-radius: ${borderRadius.md};
  color: ${colors.text.white};
`;
```

## 테마 변수

### Colors
- `colors.primary` - 메인 컬러 (#0969da)
- `colors.background.*` - 배경색
- `colors.border.*` - 테두리 색
- `colors.text.*` - 텍스트 색
- `colors.status.*` - 상태별 색상 (git, zip, direct)

### Spacing
- `spacing.xs` - 4px
- `spacing.sm` - 8px
- `spacing.md` - 12px
- `spacing.lg` - 16px
- `spacing.xl` - 20px
- `spacing.xxl` - 24px
- `spacing.xxxl` - 32px

### Border Radius
- `borderRadius.sm` - 4px
- `borderRadius.md` - 6px
- `borderRadius.lg` - 8px
- `borderRadius.xl` - 12px

## 주요 기능

### Repository List
- 반응형 카드 그리드 레이아웃
- 검색 및 필터 기능
- Git/Zip/Direct 소스 타입별 아이콘
- 페이지네이션

### Repository Detail
- 버전별 상세 정보 표시
- Git: branch, commit, scope, modules
- Zip: 파일 구조, 업로드 정보
- Version History (최대 6개 표시, 스크롤)
- Create Version, Delete 버튼

### Create Repository
- 3가지 입력 방식: Direct Input, Git Import, Zip Upload
- Git Import → Version Management 화면 연결
- Zip Upload → Zip Upload Management 화면 연결

### Version Management
- 3단계 워크플로우
- Commit 선택 → Scope 설정 → Module 선택
- 실시간 미리보기

## 실제 프로젝트 적용 가이드

1. **전체 시스템을 한번에 적용**
   ```tsx
   import App from './app/App';
   // App.tsx가 모든 화면 전환 로직을 포함
   ```

2. **개별 컴포넌트만 사용**
   ```tsx
   // 필요한 컴포넌트만 import
   import { RepositoryList } from './app/components/repository';
   import { MainLayout } from './app/components/layout';
   ```

3. **스타일만 재사용**
   ```tsx
   import { colors, spacing } from './app/styles/theme';
   ```

## 데이터 구조

### Repository 타입
```typescript
interface Repository {
  name: string;
  description: string;
  source: 'git' | 'zip' | 'direct';
  lastUpdated: string;
  latestVersion: string;
}
```

### Git Version 타입
```typescript
interface GitVersionData {
  version: string;
  date: string;
  description: string;
  branch: string;
  commit: string;
  commitMessage: string;
  scope: string;
  modules: Array<{ name: string; type: string }>;
  isLatest: boolean;
}
```

### Zip Version 타입
```typescript
interface ZipVersionData {
  version: string;
  date: string;
  description: string;
  fileName: string;
  fileSize: string;
  uploadDate: string;
  modules: Array<{ name: string; type: string }>;
  fileStructure: Array<{
    name: string;
    size?: string;
    indent: number;
    isFolder: boolean;
  }>;
  isLatest: boolean;
}
```
