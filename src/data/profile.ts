import { Profile } from "@/types";

export const profile: Profile = {
  name: "홍길동",
  title: "Creative Developer",
  typingTexts: [
    "Frontend Developer",
    "UI/UX Designer",
    "Creative Thinker",
    "Problem Solver",
  ],
  bio: "사용자 중심의 웹 경험을 설계하고 구현하는 프론트엔드 개발자입니다. 깔끔한 코드와 직관적인 인터페이스를 통해 사람과 기술 사이의 간극을 좁히는 것을 목표로 합니다. 끊임없는 학습과 도전으로 더 나은 디지털 경험을 만들어 갑니다.",
  email: "hello@example.com",
  phone: "010-1234-5678",
  location: "Seoul, South Korea",
  stats: [
    { label: "경력 연수", value: 7, suffix: "+" },
    { label: "완료 프로젝트", value: 50, suffix: "+" },
    { label: "만족 고객", value: 30, suffix: "+" },
  ],
  socialLinks: [
    { name: "GitHub", url: "https://github.com" },
    { name: "LinkedIn", url: "https://linkedin.com" },
    { name: "Blog", url: "https://tistory.com" },
  ],
};
