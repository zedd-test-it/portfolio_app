export type NavItem = {
  label: string;
  href: string;
};

export type Stat = {
  label: string;
  value: number;
  suffix: string;
};

export type Skill = {
  name: string;
  level: number;
};

export type SkillCategory = {
  category: string;
  skills: Skill[];
};

export type Project = {
  id: number;
  title: string;
  description: string;
  detailedDescription: string;
  tags: string[];
  category: string;
  githubUrl?: string;
  liveUrl?: string;
  role: string;
};

export type Experience = {
  id: number;
  period: string;
  company: string;
  position: string;
  description: string;
  type: "work" | "education" | "certificate";
};

export type SocialLink = {
  name: string;
  url: string;
};

export type Profile = {
  name: string;
  title: string;
  typingTexts: string[];
  bio: string;
  email: string;
  phone: string;
  location: string;
  stats: Stat[];
  socialLinks: SocialLink[];
};
