"use client";

import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import type { Project } from "@/lib/types";
import { getProjectContent } from "@/lib/content";
import { getProjectGalleryImages } from "@/lib/projects";
import { ProjectGalleryModal } from "@/components/ProjectGalleryModal";

interface ProjectCardProps {
  project: Project;
  locale: Locale;
}

export function ProjectCard({ project, locale }: ProjectCardProps) {
  const t = useTranslations("projects");
  const content = getProjectContent(project, locale);
  const galleryImages = getProjectGalleryImages(project);
  const [thumbnailError, setThumbnailError] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [galleryStartIndex, setGalleryStartIndex] = useState(0);
  const showThumbnail = project.thumbnail && !thumbnailError;
  const hasGallery = galleryImages.length > 0;

  const openGallery = (startIndex = 0) => {
    setGalleryStartIndex(startIndex);
    setGalleryOpen(true);
  };

  return (
    <>
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-900/6 bg-white/90 shadow-soft ring-1 ring-stone-900/4 transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated">
        {project.thumbnail && (
          <button
            type="button"
            className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100 text-left"
            onClick={() => hasGallery && openGallery(0)}
            disabled={!hasGallery}
            aria-label={hasGallery ? t("viewGallery") : undefined}
          >
            {showThumbnail ? (
              <>
                <Image
                  src={project.thumbnail}
                  alt={content.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 50vw"
                  onError={() => setThumbnailError(true)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-900/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                {hasGallery && galleryImages.length > 1 && (
                  <span className="absolute bottom-4 right-4 rounded-full border border-white/20 bg-stone-900/70 px-3 py-1 text-[0.6875rem] font-medium tracking-wide text-white backdrop-blur-sm">
                    {t("galleryCount", { count: galleryImages.length })}
                  </span>
                )}
              </>
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-stone-400">
                {content.title}
              </div>
            )}
          </button>
        )}

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="mb-3 flex items-start justify-between gap-3">
            <h3 className="font-serif text-xl text-ink">{content.title}</h3>
            {project.period && (
              <span className="shrink-0 text-xs font-medium tracking-wider text-gold">
                {project.period}
              </span>
            )}
          </div>

          <p className="mb-6 flex-1 text-sm leading-relaxed text-ink-muted">
            {content.summary}
          </p>

          <ul className="mb-6 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <li key={tech} className="tech-pill">
                {tech}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-5 border-t border-stone-900/5 pt-5 text-sm">
            {hasGallery && (
              <button
                type="button"
                onClick={() => openGallery(0)}
                className="font-medium text-accent transition-colors hover:text-accent-dark"
              >
                {t("viewGallery")}
                {galleryImages.length > 1 ? ` · ${galleryImages.length}` : ""}
              </button>
            )}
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
                className="link-subtle font-medium"
              >
                {t("viewRepo")} ↗
              </a>
            )}
          </div>
        </div>
      </article>

      {galleryOpen && hasGallery && (
        <ProjectGalleryModal
          title={content.title}
          images={galleryImages}
          initialIndex={galleryStartIndex}
          onClose={() => setGalleryOpen(false)}
        />
      )}
    </>
  );
}
