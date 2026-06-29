export interface ProfileLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  nickname: string;
  tagline: string;
  bio: string[];
  skills: string[];
  links: {
    email: string;
    github: string;
    linkedin: string;
  };
}

export interface ProjectLinks {
  demo?: string;
  repo?: string;
}

export interface ProjectLocaleContent {
  title: string;
  summary: string;
  description: string;
}

export interface Project {
  slug: string;
  featured: boolean;
  period?: string;
  techStack: string[];
  thumbnail?: string;
  links: ProjectLinks;
  en: ProjectLocaleContent;
  ko: ProjectLocaleContent;
}

export interface ProjectsData {
  projects: Project[];
}
