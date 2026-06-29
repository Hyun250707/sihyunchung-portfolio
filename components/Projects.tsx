"use client";

import { useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import type { Project } from "@/lib/types";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeader } from "@/components/SectionHeader";

interface ProjectsProps {
  projects: Project[];
  locale: Locale;
}

export function Projects({ projects, locale }: ProjectsProps) {
  const t = useTranslations("projects");

  return (
    <section id="projects" className="section-panel-muted">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-28">
        <SectionHeader label={t("title")} />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}
