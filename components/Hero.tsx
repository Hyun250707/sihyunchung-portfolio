"use client";

import { useTranslations } from "next-intl";
import type { Profile } from "@/lib/types";

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  const t = useTranslations("hero");

  return (
    <section className="mx-auto max-w-3xl px-6 pb-20 pt-24 sm:pt-32">
      <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
        Portfolio
      </p>
      <h1 className="font-serif text-4xl font-normal leading-tight tracking-tight text-stone-900 sm:text-5xl md:text-6xl">
        {profile.name}
        <span className="mt-2 block text-2xl font-sans font-light text-stone-500 sm:text-3xl">
          / {profile.nickname}
        </span>
      </h1>
      <p className="mt-8 max-w-xl text-lg leading-relaxed text-stone-600 sm:text-xl">
        {profile.tagline}
      </p>
      <a
        href="#projects"
        className="mt-10 inline-flex items-center gap-2 rounded-full border border-stone-300 px-5 py-2.5 text-sm font-medium text-stone-800 transition-colors hover:border-accent hover:text-accent"
      >
        {t("viewProjects")}
        <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}
