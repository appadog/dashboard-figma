# Repository Management System - 실제 프로젝트 적용 가이드

이 문서는 작성된 Repository Management System 컴포넌트를 실제 프로젝트에 적용하는 방법을 설명합니다.

## 📁 프로젝트 구조

```
src/app/
├── components/
│   ├── common/                    # 공통 컴포넌트
│   │   ├── Button.tsx             # 재사용 가능한 버튼
│   │   ├── Sidebar.tsx            # 네비게이션 사이드바
│   │   ├── PageHeader.tsx         # 페이지 헤더
│   │   └── index.ts               # Export 통합
│   │
│   ├── layout/                    # 레이아웃
│   │   ├── MainLayout.tsx         # 메인 레이아웃 (Sidebar + Content)
│   │   └── index.ts
│   │
│   ├── repository/                # Repository 관련
│   │   ├── RepositoryList.tsx     # 새 구조 - 카드 그리드 목록
│   │   ├── RepositoryCard.tsx     # 카드 컴포넌트
│   │   └── index.ts
│   │
│   ├── CreateRepository.tsx       # Repository 생성
│   ├── RepositoriesList.tsx       # 기존 목록 (호환성)
│   ├── RepositoryDetail.tsx       # Repository 상세
│   ├── VersionManagement.tsx      # Git 버전 관리
│   └── ZipUploadManagement.tsx    # Zip 업로드 관리
│
├── styles/
│   └── theme.ts                   # 공통 스타일 변수
│
└── App.tsx                        # 메인 앱
```

## 🚀 적용 방법

### 방법 1: 전체 시스템 적용 (권장)

기존 App.tsx를 그대로 사용하면 모든 화면이 통합되어 동작합니다.

```tsx
import App from './app/App';

function Root() {
  return <App />;
}
```

**포함된 기능:**
- Repository 목록 (카드 형태)
- Repository 생성 (Direct/Git/Zip)
- Repository 상세 정보
- Version Management (Git)
- Zip Upload Management
- 화면 전환 로직

### 방법 2: 개별 컴포넌트 사용

필요한 컴포넌트만 선택적으로 import하여 사용:

#### 2-1. Repository 목록만 사용

```tsx
import { RepositoryList } from './app/components/repository';

function MyRepositories() {
  const handleCreate = () => {
    console.log('Create new repository');
  };

  const handleSelect = (repo) => {
    console.log('Selected:', repo);
  };

  return (
    <RepositoryList 
      onCreateNew={handleCreate}
      onSelectRepository={handleSelect}
    />
  );
}
```

#### 2-2. 레이아웃 + 커스텀 콘텐츠

```tsx
import { MainLayout } from './app/components/layout';
import { PageHeader } from './app/components/common';

function CustomPage() {
  return (
    <MainLayout activeNav="dashboard">
      <PageHeader
        title="My Custom Page"
        subtitle="Custom subtitle"
        showSearch
      />
      {/* 커스텀 콘텐츠 */}
    </MainLayout>
  );
}
```

#### 2-3. 공통 컴포넌트만 사용

```tsx
import { Button, Sidebar } from './app/components/common';
import { colors, spacing } from './app/styles/theme';
import styled from 'styled-components';

const MyContainer = styled.div`
  background-color: ${colors.background.light};
  padding: ${spacing.xl};
`;

function MyComponent() {
  return (
    <MyContainer>
      <Button variant="primary" onClick={handleClick}>
        Submit
      </Button>
      <Button variant="secondary">
        Cancel
      </Button>
    </MyContainer>
  );
}
```

### 방법 3: 기존 프로젝트에 통합

#### Step 1: 파일 복사
```bash
# 필요한 폴더 복사
cp -r src/app/components your-project/src/
cp -r src/app/styles your-project/src/
```

#### Step 2: 의존성 확인
```json
{
  "dependencies": {
    "react": "^18.x",
    "styled-components": "^6.x",
    "lucide-react": "^0.x"
  }
}
```

#### Step 3: 경로 수정
프로젝트 구조에 맞게 import 경로를 수정:

```tsx
// Before
import { Button } from './app/components/common';

// After (예시)
import { Button } from '@/components/common';
```

## 📚 주요 컴포넌트 사용법

### 1. Button

```tsx
import { Button, ActionButton } from './components/common';

// Primary 버튼 (파란색)
<Button variant="primary" onClick={handleClick}>
  Create
</Button>

// Secondary 버튼 (흰색 배경)
<Button variant="secondary">
  Cancel
</Button>

// Action 버튼 (작은 버튼)
<ActionButton onClick={handleAction}>
  •••
</ActionButton>
```

### 2. MainLayout

```tsx
import { MainLayout } from './components/layout';

<MainLayout activeNav="dashboard" onNavigate={handleNav}>
  {/* 페이지 콘텐츠 */}
</MainLayout>
```

**Props:**
- `activeNav`: 'dashboard' | 'settings' | 'profile' | 'documentation'
- `onNavigate`: (item: string) => void

### 3. PageHeader

```tsx
import { PageHeader } from './components/common';
import { Button } from './components/common';

<PageHeader
  title="Repositories"
  subtitle="Welcome back, Alex"
  showSearch
  showFilters
  actionButton={
    <Button variant="primary" onClick={handleCreate}>
      + Create Repository
    </Button>
  }
/>
```

**Props:**
- `title`: string (필수)
- `subtitle`: string (선택)
- `showSearch`: boolean (검색바 표시)
- `showFilters`: boolean (필터 버튼 표시)
- `actionButton`: ReactNode (우측 버튼)

### 4. RepositoryCard

```tsx
import { RepositoryCard } from './components/repository';

<RepositoryCard
  name="backend-api-v2"
  description="Core API service"
  source="git"
  lastUpdated="2 hours ago"
  latestVersion="v1.4.2"
  onClick={() => console.log('clicked')}
  onActionClick={() => console.log('action')}
/>
```

**Props:**
- `source`: 'git' | 'zip' | 'direct'
- 나머지는 문자열

### 5. RepositoryList

```tsx
import { RepositoryList } from './components/repository';
import type { Repository } from './components/repository';

const myRepositories: Repository[] = [
  {
    name: 'my-repo',
    description: 'Description',
    source: 'git',
    lastUpdated: '1 hour ago',
    latestVersion: 'v1.0.0'
  }
];

<RepositoryList
  repositories={myRepositories}
  onCreateNew={handleCreate}
  onSelectRepository={handleSelect}
/>
```

## 🎨 스타일 테마 사용

### 테마 변수 가져오기

```tsx
import { colors, spacing, borderRadius, fontSize } from './styles/theme';
import styled from 'styled-components';

const MyComponent = styled.div`
  background-color: ${colors.primary};
  padding: ${spacing.lg};
  border-radius: ${borderRadius.md};
  font-size: ${fontSize.md};
`;
```

### 사용 가능한 테마 변수

#### Colors
```tsx
colors.primary                 // #0969da
colors.primaryHover           // #0860ca

colors.background.white       // #ffffff
colors.background.light       // #f8f9fa
colors.background.hover       // #f3f4f6

colors.border.light          // #e1e4e8
colors.border.default        // #d0d7de

colors.text.primary          // #24292f
colors.text.secondary        // #57606a
colors.text.white            // #ffffff

colors.status.git.bg         // #ddf4ff
colors.status.git.text       // #0969da
colors.status.zip.bg         // #fff4d5
colors.status.zip.text       // #bf8700
colors.status.direct.bg      // #d5f5e3
colors.status.direct.text    // #1a7f37
```

#### Spacing
```tsx
spacing.xs      // 4px
spacing.sm      // 8px
spacing.md      // 12px
spacing.lg      // 16px
spacing.xl      // 20px
spacing.xxl     // 24px
spacing.xxxl    // 32px
```

#### Border Radius
```tsx
borderRadius.sm    // 4px
borderRadius.md    // 6px
borderRadius.lg    // 8px
borderRadius.xl    // 12px
```

## 🔧 커스터마이징

### 테마 색상 변경

`src/app/styles/theme.ts` 파일을 수정:

```tsx
export const colors = {
  primary: '#your-color',  // 메인 색상 변경
  // ...
};
```

### 컴포넌트 스타일 오버라이드

```tsx
import { Button } from './components/common';
import styled from 'styled-components';

const CustomButton = styled(Button)`
  background-color: #your-color;
  padding: 20px;
  
  &:hover {
    background-color: #your-hover-color;
  }
`;
```

### 새 버튼 variant 추가

`src/app/components/common/Button.tsx` 수정:

```tsx
export const Button = styled.button<{ variant?: 'primary' | 'secondary' | 'danger' }>`
  // ... 기존 코드
  
  ${props => props.variant === 'danger' && `
    background-color: #dc2626;
    color: white;
    
    &:hover {
      background-color: #b91c1c;
    }
  `}
`;
```

## 📦 데이터 구조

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

### Git Version 데이터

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

### Zip Version 데이터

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

## 🔗 API 연동 예시

### Repository 목록 가져오기

```tsx
import { RepositoryList } from './components/repository';
import { useState, useEffect } from 'react';

function RepositoriesPage() {
  const [repos, setRepos] = useState([]);

  useEffect(() => {
    fetch('/api/repositories')
      .then(res => res.json())
      .then(data => setRepos(data));
  }, []);

  return (
    <RepositoryList
      repositories={repos}
      onCreateNew={() => navigate('/create')}
      onSelectRepository={(repo) => navigate(`/repo/${repo.name}`)}
    />
  );
}
```

### Repository 생성

```tsx
import { CreateRepository } from './components/CreateRepository';

function CreatePage() {
  const handleValidate = async (type: 'git' | 'zip') => {
    // API 호출
    const response = await fetch('/api/repositories', {
      method: 'POST',
      body: JSON.stringify({ type, ...formData })
    });
    
    if (response.ok) {
      navigate('/version-management');
    }
  };

  return (
    <CreateRepository 
      onValidate={handleValidate}
      onBack={() => navigate('/repositories')}
    />
  );
}
```

## 💡 팁

1. **반응형 디자인**: 모든 컴포넌트는 반응형으로 설계되어 있습니다.
2. **타입 안전성**: TypeScript를 사용하여 타입 에러를 방지하세요.
3. **재사용성**: 공통 컴포넌트를 최대한 활용하세요.
4. **일관성**: theme.ts의 변수를 사용하여 일관된 디자인을 유지하세요.

## 📝 다음 단계

- [ ] API 연동
- [ ] 인증/권한 추가
- [ ] 에러 처리 강화
- [ ] 로딩 상태 추가
- [ ] 테스트 작성
- [ ] 접근��� 개선

## 🐛 문제 해결

### styled-components 관련 경고
```tsx
// ❌ 잘못된 방법
<NavItem active={true}>

// ✅ 올바른 방법
<NavItem $active={true}>
```

DOM에 전달되지 않아야 할 props는 `$` 접두사를 사용하세요.

### import 경로 오류
절대 경로 사용을 위해 `tsconfig.json` 또는 `vite.config.ts` 설정:

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["src/*"]
    }
  }
}
```

## 📞 지원

더 자세한 정보는 `/src/app/components/README.md`를 참고하세요.
