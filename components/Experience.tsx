"use client";

import { useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import type { Experience } from "@/lib/types";
import { getExperienceContent } from "@/lib/content";
import { SectionHeader } from "@/components/SectionHeader";

interface ExperienceSectionProps {
  experiences: Experience[];
  locale: Locale;
}

export function ExperienceSection({ experiences, locale }: ExperienceSectionProps) {
  const t = useTranslations("experience");

  return (
    <section id="experience">
      <div className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
        <SectionHeader label={t("title")} />
        <ul className="relative space-y-0">
          <span
            className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-accent/40 via-stone-300/60 to-transparent"
            aria-hidden="true"
          />
          {experiences.map((item) => {
            const content = getExperienceContent(item, locale);
            return (
              <li key={item.slug} className="relative pb-10 pl-8 last:pb-0">
                <span
                  className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-white bg-accent shadow-sm ring-2 ring-accent/20"
                  aria-hidden="true"
                />
                <div className="section-panel rounded-xl p-5 transition-shadow hover:shadow-elevated">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-2">
                    <h3 className="text-base font-medium text-ink">{content.title}</h3>
                    <span className="text-xs font-medium tracking-wide text-stone-400">
                      {content.period}
                    </span>
                    {item.ongoing && (
                      <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wider text-accent">
                        {t("ongoing")}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {content.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
