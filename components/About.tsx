"use client";

import { useTranslations } from "next-intl";
import type { Profile } from "@/lib/types";

interface AboutProps {
  profile: Profile;
}

export function About({ profile }: AboutProps) {
  const t = useTranslations("about");

  return (
    <section id="about" className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-3xl px-6 py-20 sm:py-24">
        <h2 className="mb-10 text-sm font-medium uppercase tracking-widest text-accent">
          {t("title")}
        </h2>
        <div className="space-y-5 text-base leading-relaxed text-stone-600 sm:text-lg">
          {profile.bio.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-14">
          <h3 className="mb-5 text-sm font-medium uppercase tracking-widest text-stone-400">
            {t("skillsTitle")}
          </h3>
          <ul className="flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <li
                key={skill}
                className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 text-sm text-stone-700"
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
