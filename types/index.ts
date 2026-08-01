export interface Skill {
  name: string;
  icon: string;
  category: "frontend" | "backend" | "tools" | "design";
  level: number; // 1-5
}

export interface Experience {
  id: string;
  type: "work" | "education";
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  tags: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  gradient: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface NavLink {
  label: string;
  href: string;
}
