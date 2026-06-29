"use client";

import { useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import type { Project } from "@/lib/types";
import { ProjectCard } from "@/components/ProjectCard";

interface ProjectsProps {
  projects: Project[];
  locale: Locale;
}

export function Projects({ projects, locale }: ProjectsProps) {
  const t = useTranslations("projects");

  return (
    <section id="projects" className="border-t border-stone-200">
      <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
        <h2 className="mb-12 text-sm font-medium uppercase tracking-widest text-accent">
          {t("title")}
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}
