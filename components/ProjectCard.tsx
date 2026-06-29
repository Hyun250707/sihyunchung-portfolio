"use client";

import { useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import type { Project } from "@/lib/types";
import { getProjectContent } from "@/lib/content";

interface ProjectCardProps {
  project: Project;
  locale: Locale;
}

export function ProjectCard({ project, locale }: ProjectCardProps) {
  const t = useTranslations("projects");
  const content = getProjectContent(project, locale);

  return (
    <article className="group flex flex-col rounded-xl border border-stone-200 bg-white p-6 transition-all hover:border-stone-300 hover:shadow-sm">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-medium text-stone-900">{content.title}</h3>
          {project.period && (
            <p className="mt-1 text-sm text-stone-400">{project.period}</p>
          )}
        </div>
      </div>

      <p className="mb-5 flex-1 text-sm leading-relaxed text-stone-600">
        {content.summary}
      </p>

      <ul className="mb-5 flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <li
            key={tech}
            className="rounded-md bg-stone-100 px-2 py-0.5 text-xs text-stone-600"
          >
            {tech}
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-4 text-sm">
        {project.links.demo && (
          <a
            href={project.links.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-accent transition-colors hover:text-accent-dark"
          >
            {t("viewDemo")} ↗
          </a>
        )}
        {project.links.repo && (
          <a
            href={project.links.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-stone-600 transition-colors hover:text-stone-900"
          >
            {t("viewRepo")} ↗
          </a>
        )}
      </div>
    </article>
  );
}
