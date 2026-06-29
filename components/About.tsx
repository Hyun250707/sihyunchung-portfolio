"use client";

import { useTranslations } from "next-intl";
import type { Profile } from "@/lib/types";
import { SectionHeader } from "@/components/SectionHeader";

interface AboutProps {
  profile: Profile;
}

export function About({ profile }: AboutProps) {
  const t = useTranslations("about");

  return (
    <section id="about" className="section-panel-muted">
      <div className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
        <SectionHeader label={t("title")} />
        <div className="space-y-6 text-base leading-[1.8] text-ink-muted sm:text-lg">
          {profile.bio.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="section-panel mt-14 rounded-2xl p-6 sm:p-8">
          <h3 className="mb-6 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-gold">
            {t("educationTitle")}
          </h3>
          <dl className="space-y-4">
            <div className="flex flex-col gap-1 border-b border-stone-900/5 pb-4 sm:flex-row sm:gap-6">
              <dt className="w-28 shrink-0 text-sm font-medium text-stone-400">
                {t("universityLabel")}
              </dt>
              <dd className="text-base text-ink">{profile.education.university}</dd>
            </div>
            <div className="flex flex-col gap-1 border-b border-stone-900/5 pb-4 sm:flex-row sm:gap-6">
              <dt className="w-28 shrink-0 text-sm font-medium text-stone-400">
                {t("majorLabel")}
              </dt>
              <dd className="text-base text-ink">{profile.education.major}</dd>
            </div>
            <div className="flex flex-col gap-1 sm:flex-row sm:gap-6">
              <dt className="w-28 shrink-0 text-sm font-medium text-stone-400">
                {t("doubleMajorLabel")}
              </dt>
              <dd className="text-base text-ink">{profile.education.doubleMajor}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-14">
          <h3 className="mb-6 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-gold">
            {t("skillsTitle")}
          </h3>
          <ul className="flex flex-wrap gap-2.5">
            {profile.skills.map((skill) => (
              <li key={skill} className="tag-pill">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
