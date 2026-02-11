# 개인 포트폴리오 1페이지 웹사이트 - 기능 명세서

## 1. 프로젝트 개요

| 항목 | 내용 |
|---|---|
| **프로젝트명** | 개인 포트폴리오 웹사이트 |
| **유형** | 단일 페이지 애플리케이션 (SPA) |
| **기술 스택** | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| **목표** | 모던하고 전문적인 개인 포트폴리오 페이지 |
| **반응형** | 모바일(360px) / 태블릿(768px) / 데스크톱(1280px+) |

---

## 2. 페이지 구조 (섹션 구성)

```
[Header / Navigation]
  └─ 고정 상단 네비게이션 바
[Section 1] Hero
  └─ 메인 비주얼 + 소개 텍스트 + CTA
[Section 2] About
  └─ 자기소개 + 프로필 이미지 + 기술 스택
[Section 3] Skills
  └─ 기술 역량 시각화
[Section 4] Projects
  └─ 프로젝트 포트폴리오 카드 목록
[Section 5] Experience
  └─ 경력 / 이력 타임라인
[Section 6] Contact
  └─ 연락처 폼 + SNS 링크
[Footer]
  └─ 저작권 + 소셜 링크
```

---

## 3. 섹션별 상세 명세

### 3.1 Header (고정 네비게이션)

| 항목 | 명세 |
|---|---|
| **위치** | 상단 고정 (sticky), 스크롤 시 배경 블러 + 그림자 효과 적용 |
| **좌측** | 로고 또는 이름 텍스트 (클릭 시 Hero 섹션으로 이동) |
| **우측** | 네비게이션 메뉴: About, Skills, Projects, Experience, Contact |
| **동작** | 클릭 시 해당 섹션으로 **smooth scroll** 이동 |
| **활성 표시** | 현재 뷰포트에 보이는 섹션에 해당하는 메뉴 항목 하이라이트 (Intersection Observer) |
| **모바일** | 햄버거 메뉴 버튼 → 슬라이드 드로어 또는 풀스크린 오버레이 메뉴 |
| **다크모드** | 우측 토글 버튼으로 라이트/다크 모드 전환 (시스템 설정 기본값 따름) |

### 3.2 Hero 섹션

| 항목 | 명세 |
|---|---|
| **레이아웃** | 전체 뷰포트 높이 (100vh), 중앙 정렬 |
| **콘텐츠** | 인사말 텍스트, 이름(강조), 직함/한 줄 소개 |
| **타이핑 효과** | 직함 또는 키워드를 타이핑 애니메이션으로 순환 표시 (예: "Frontend Developer", "UI/UX Designer") |
| **CTA 버튼** | "프로젝트 보기" → Projects 섹션 스크롤 / "이력서 다운로드" → PDF 다운로드 |
| **배경** | 그라디언트 배경 또는 미니멀 파티클/기하학적 애니메이션 |
| **스크롤 유도** | 하단에 아래 방향 스크롤 표시 아이콘 (애니메이션) |

### 3.3 About 섹션

| 항목 | 명세 |
|---|---|
| **레이아웃** | 2컬럼 (좌: 프로필 이미지 / 우: 텍스트) → 모바일에서 1컬럼 |
| **프로필 이미지** | 원형 또는 라운드 사각형, hover 시 미세 확대 효과 |
| **텍스트 영역** | 자기소개 (3~5줄), 핵심 가치/철학 키워드 |
| **정보 카드** | 경력 연수, 완료 프로젝트 수, 고객 수 등 숫자 통계 (카운트업 애니메이션) |
| **스크롤 애니메이션** | 섹션 진입 시 fade-in + slide-up 효과 |

### 3.4 Skills 섹션

| 항목 | 명세 |
|---|---|
| **분류** | 카테고리별 그룹핑 (Frontend, Backend, Tools 등) |
| **표시 방식** | 기술 아이콘 + 기술명 + 숙련도 프로그레스 바 (%) 또는 아이콘 그리드 |
| **프로그레스 바** | 섹션 진입 시 0%에서 목표값까지 애니메이션 |
| **아이콘** | 각 기술 로고 아이콘 (SVG), hover 시 툴팁으로 상세 설명 |
| **반응형** | 데스크톱 3~4컬럼 / 태블릿 2컬럼 / 모바일 1컬럼 그리드 |

### 3.5 Projects 섹션

| 항목 | 명세 |
|---|---|
| **필터** | 상단 카테고리 탭 (All, Web, Mobile, Design 등) 클릭 시 필터링 |
| **카드 구성** | 프로젝트 썸네일 이미지, 프로젝트명, 간단 설명, 사용 기술 태그 |
| **카드 인터랙션** | hover 시 오버레이 표시 (상세보기 + GitHub + Live Demo 링크 버튼) |
| **모달** | 카드 클릭 시 모달 팝업으로 프로젝트 상세 정보 표시 (스크린샷 슬라이더, 상세 설명, 역할, 기술 스택, 링크) |
| **카드 수** | 초기 6개 표시, "더 보기" 버튼으로 추가 로드 |
| **애니메이션** | 필터 변경 시 카드 fade + scale 트랜지션 |

### 3.6 Experience 섹션

| 항목 | 명세 |
|---|---|
| **레이아웃** | 수직 타임라인 (중앙선 기준 좌/우 교대 배치) → 모바일에서 좌측 단일 라인 |
| **항목 구성** | 기간, 회사/조직명, 직함, 주요 업무 설명 (3줄 이내) |
| **타임라인 포인트** | 원형 아이콘 (회사 로고 또는 아이콘) |
| **애니메이션** | 스크롤 시 각 항목 순차적 fade-in 등장 |
| **확장** | 학력, 자격증 등 서브 탭으로 분리 가능 |

### 3.7 Contact 섹션

| 항목 | 명세 |
|---|---|
| **레이아웃** | 2컬럼 (좌: 연락처 정보 / 우: 문의 폼) → 모바일 1컬럼 |
| **연락처 정보** | 이메일, 전화번호, 위치(도시), SNS 아이콘 링크 |
| **문의 폼 필드** | 이름 (필수), 이메일 (필수), 제목, 메시지 (필수) |
| **유효성 검사** | 클라이언트 사이드 검증 (이메일 형식, 필수값 체크), 에러 메시지 인라인 표시 |
| **제출** | 제출 버튼 클릭 → 로딩 스피너 → 성공/실패 토스트 알림 |
| **스팸 방지** | 허니팟 필드 또는 간단한 봇 방지 처리 |

### 3.8 Footer

| 항목 | 명세 |
|---|---|
| **콘텐츠** | 저작권 표시 (© 2026 이름), SNS 아이콘 링크 (GitHub, LinkedIn, Tistory 등) |
| **Back to Top** | 우측 하단 고정 플로팅 버튼 → 클릭 시 최상단 smooth scroll (스크롤이 일정량 이상일 때만 표시) |

---

## 4. 공통 기능 요구사항

### 4.1 다크모드

- 시스템 설정(prefers-color-scheme) 감지 후 기본값 적용
- Header 토글 버튼으로 수동 전환
- `localStorage`에 사용자 선택 저장 (새로고침 시 유지)
- 모든 섹션에 다크/라이트 컬러 토큰 적용

### 4.2 스크롤 애니메이션

- **Intersection Observer** 기반으로 섹션 진입 시 트리거
- 기본 패턴: `fade-in` + `translate-y(20px → 0)`, `duration: 600ms`, `ease-out`
- 한 번 등장 후 반복하지 않음 (`once: true`)

### 4.3 반응형 디자인

| 구간 | 브레이크포인트 | 비고 |
|---|---|---|
| Mobile | < 768px | 1컬럼, 햄버거 메뉴 |
| Tablet | 768px ~ 1279px | 2컬럼 조정 |
| Desktop | ≥ 1280px | 풀 레이아웃 |

### 4.4 접근성 (A11y)

- 시맨틱 HTML 태그 사용 (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`)
- 모든 인터랙티브 요소에 `aria-label`, `tabIndex`, 키보드 이벤트 핸들러 적용
- 이미지에 `alt` 속성 필수
- 포커스 가시성 보장 (`focus-visible` 스타일)
- 색상 대비 WCAG AA 기준 충족

### 4.5 SEO / 메타데이터

- `<title>`, `<meta description>`, Open Graph 태그 설정
- Next.js `metadata` API 활용
- `robots.txt`, `sitemap.xml` 생성

### 4.6 성능

- 이미지: Next.js `<Image>` 컴포넌트 사용 (WebP, lazy loading)
- 폰트: `next/font`로 Google Fonts 최적화 로드
- 코드 스플리팅: 모달 등 조건부 컴포넌트 `dynamic import`

---

## 5. 데이터 관리 방식

- 모든 포트폴리오 콘텐츠는 **별도 데이터 파일**(`/src/data/`)에서 TypeScript 객체로 관리
- 파일 분리: `profile.ts`, `skills.ts`, `projects.ts`, `experience.ts`
- DB 연동 없이 정적 데이터로 운영 (추후 CMS 연동 확장 가능)

```
src/
├── app/
│   ├── layout.tsx          # 루트 레이아웃 (폰트, 메타데이터, 테마)
│   ├── page.tsx            # 메인 페이지 (섹션 조합)
│   └── globals.css         # 글로벌 스타일
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ExperienceSection.tsx
│   │   └── ContactSection.tsx
│   └── ui/
│       ├── ProjectCard.tsx
│       ├── ProjectModal.tsx
│       ├── TimelineItem.tsx
│       ├── SkillBar.tsx
│       ├── ThemeToggle.tsx
│       ├── MobileMenu.tsx
│       ├── ScrollToTop.tsx
│       └── TypingEffect.tsx
├── data/
│   ├── profile.ts
│   ├── skills.ts
│   ├── projects.ts
│   └── experience.ts
├── hooks/
│   ├── useScrollSpy.ts     # 네비게이션 활성 섹션 감지
│   ├── useIntersection.ts  # 스크롤 애니메이션 트리거
│   └── useTheme.ts         # 다크모드 상태 관리
└── types/
    └── index.ts             # 공통 타입 정의
```

---

## 6. 디자인 가이드라인

| 항목 | 명세 |
|---|---|
| **컬러** | Primary: #2563EB (Blue-600) / Accent: #8B5CF6 (Violet-500) / 다크모드 배경: #0F172A |
| **타이포그래피** | Heading: Inter (Bold 700) / Body: Inter (Regular 400) |
| **간격** | 섹션 간 padding: `py-20` (80px) / 최대 너비: `max-w-6xl` (1152px) 중앙 정렬 |
| **카드 스타일** | `rounded-xl`, `shadow-lg`, hover 시 `shadow-2xl` + `scale(1.02)` |
| **전환 효과** | 모든 인터랙션 `transition duration-300 ease-in-out` |
