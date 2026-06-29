"use client";

import { useLocale, useTranslations } from "next-intl";
import type { Profile } from "@/lib/types";
import { HeroPhotoCollage } from "@/components/HeroPhotoCollage";

interface HeroProps {
  profile: Profile;
}

export function Hero({ profile }: HeroProps) {
  const t = useTranslations("hero");
  const locale = useLocale();
  const isKo = locale === "ko";

  return (
    <section className="relative mx-auto max-w-5xl px-6 pb-24 pt-20 sm:pb-28 sm:pt-28">
      <div
        className="pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-16 bottom-0 h-48 w-48 rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex flex-col gap-14 lg:flex-row lg:items-center lg:justify-between lg:gap-10 xl:gap-14">
        <div className="w-full min-w-0 max-w-2xl flex-1 lg:min-w-[18rem] lg:max-w-xl xl:max-w-2xl">
          <p className="mb-6 inline-flex items-center gap-2 text-[0.6875rem] font-semibold uppercase tracking-[0.24em] text-gold">
            <span className="h-px w-8 bg-gold/60" />
            Portfolio
          </p>
          <h1
            className={`hero-name break-keep text-4xl font-normal leading-tight text-ink sm:text-5xl lg:text-6xl ${
              isKo ? "whitespace-nowrap font-sans" : "font-serif tracking-tight"
            }`}
          >
            {profile.name}
          </h1>
          <p
            className={`mt-3 text-2xl font-light text-stone-500 sm:text-3xl ${
              isKo ? "font-sans not-italic" : "font-serif italic"
            }`}
          >
            {profile.nickname}
          </p>
          <blockquote className="mt-8 max-w-xl border-l-2 border-gold/50 pl-5 font-serif text-lg leading-relaxed text-ink sm:text-xl sm:leading-relaxed">
            {t("quote")}
          </blockquote>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
            {profile.tagline}
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn-primary">
              {t("viewProjects")}
              <span aria-hidden="true">→</span>
            </a>
            <a href="#contact" className="link-subtle text-sm font-medium">
              {t("contact")}
            </a>
          </div>
        </div>

        {profile.profileImage && (
          <div className="w-full shrink-0 lg:w-auto">
            <HeroPhotoCollage
              name={profile.name}
              profileImage={profile.profileImage}
              lifePhotos={profile.lifePhotos}
            />
          </div>
        )}
      </div>
    </section>
  );
}
