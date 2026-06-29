export interface ProfileLink {
  label: string;
  href: string;
}

export interface Profile {
  name: string;
  nickname: string;
  tagline: string;
  profileImage?: string;
  lifePhotos?: string[];
  bio: string[];
  education: {
    university: string;
    major: string;
    doubleMajor: string;
  };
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
  images?: string[];
  links: ProjectLinks;
  en: ProjectLocaleContent;
  ko: ProjectLocaleContent;
}

export interface ProjectsData {
  projects: Project[];
}

export interface ExperienceLocaleContent {
  title: string;
  period: string;
  description: string;
}

export interface Experience {
  slug: string;
  ongoing?: boolean;
  en: ExperienceLocaleContent;
  ko: ExperienceLocaleContent;
}

export interface ExperienceData {
  experiences: Experience[];
}
