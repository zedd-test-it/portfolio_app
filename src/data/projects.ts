import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description: "React와 Next.js를 활용한 풀스택 이커머스 플랫폼",
    detailedDescription:
      "사용자 인증, 장바구니, 결제 시스템을 포함한 완전한 이커머스 솔루션입니다. Server Components와 Server Actions를 활용하여 최적화된 성능을 제공합니다.",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
    category: "Web",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    role: "풀스택 개발",
  },
  {
    id: 2,
    title: "Dashboard Analytics",
    description: "실시간 데이터 시각화 대시보드 애플리케이션",
    detailedDescription:
      "WebSocket 기반 실시간 데이터 스트리밍과 D3.js 차트를 결합한 분석 대시보드입니다. 복잡한 데이터를 직관적으로 시각화하여 의사결정을 지원합니다.",
    tags: ["React", "D3.js", "WebSocket", "Node.js"],
    category: "Web",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    role: "프론트엔드 리드",
  },
  {
    id: 3,
    title: "Health & Fitness App",
    description: "React Native 기반 건강 관리 모바일 앱",
    detailedDescription:
      "운동 기록, 식단 관리, 건강 지표 추적 기능을 포함한 모바일 앱입니다. HealthKit/Google Fit 연동으로 정확한 데이터를 제공합니다.",
    tags: ["React Native", "TypeScript", "Firebase"],
    category: "Mobile",
    githubUrl: "https://github.com",
    role: "모바일 개발",
  },
  {
    id: 4,
    title: "Design System",
    description: "재사용 가능한 UI 컴포넌트 라이브러리",
    detailedDescription:
      "Storybook 기반의 체계적인 디자인 시스템으로, 40개 이상의 컴포넌트를 포함합니다. 접근성과 테마 커스터마이징을 최우선으로 설계되었습니다.",
    tags: ["React", "Storybook", "Tailwind CSS", "Radix UI"],
    category: "Design",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    role: "디자인 시스템 설계",
  },
  {
    id: 5,
    title: "AI Chat Interface",
    description: "LLM 기반 대화형 AI 챗봇 인터페이스",
    detailedDescription:
      "OpenAI API를 활용한 스트리밍 응답 기반 챗 인터페이스입니다. 마크다운 렌더링, 코드 하이라이팅, 대화 히스토리 관리 기능을 포함합니다.",
    tags: ["Next.js", "OpenAI API", "Vercel AI SDK"],
    category: "Web",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    role: "풀스택 개발",
  },
  {
    id: 6,
    title: "Travel Companion App",
    description: "여행 일정 관리 및 공유 모바일 앱",
    detailedDescription:
      "지도 기반 여행 일정 관리 앱으로, 경로 최적화와 실시간 공유 기능을 제공합니다. 오프라인 모드를 지원하여 해외 여행 시에도 사용 가능합니다.",
    tags: ["React Native", "MapBox", "Supabase"],
    category: "Mobile",
    githubUrl: "https://github.com",
    role: "모바일 개발",
  },
  {
    id: 7,
    title: "Brand Identity Website",
    description: "브랜드 아이덴티티 쇼케이스 웹사이트",
    detailedDescription:
      "모션 그래픽과 인터랙티브 요소를 활용한 브랜드 소개 웹사이트입니다. GSAP 애니메이션과 Three.js 3D 요소로 몰입감 있는 경험을 제공합니다.",
    tags: ["Next.js", "GSAP", "Three.js", "Framer Motion"],
    category: "Design",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    role: "크리에이티브 개발",
  },
  {
    id: 8,
    title: "Task Management Tool",
    description: "드래그 앤 드롭 기반 칸반 보드 프로젝트 관리 툴",
    detailedDescription:
      "Notion과 Trello에서 영감을 받은 프로젝트 관리 도구입니다. 실시간 협업, 알림, 타임라인 뷰 등 다양한 기능을 제공합니다.",
    tags: ["React", "DnD Kit", "Supabase", "Tailwind CSS"],
    category: "Web",
    githubUrl: "https://github.com",
    liveUrl: "https://example.com",
    role: "프론트엔드 개발",
  },
];
