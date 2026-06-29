import type { Locale } from "@/i18n/routing";
import type { Profile, Project, ProjectsData } from "@/lib/types";

import profileEn from "@/content/profile.en.json";
import profileKo from "@/content/profile.ko.json";
import projectsData from "@/content/projects.json";

const profiles: Record<Locale, Profile> = {
  en: profileEn as Profile,
  ko: profileKo as Profile,
};

export function getProfile(locale: Locale): Profile {
  return profiles[locale];
}

export function getProjects(): Project[] {
  return (projectsData as ProjectsData).projects;
}

export function getFeaturedProjects(): Project[] {
  return getProjects().filter((project) => project.featured);
}

export function getProjectContent(project: Project, locale: Locale) {
  return project[locale];
}
