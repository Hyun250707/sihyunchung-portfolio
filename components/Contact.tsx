"use client";

import { useTranslations } from "next-intl";
import type { Profile } from "@/lib/types";
import { SectionHeader } from "@/components/SectionHeader";

interface ContactProps {
  profile: Profile;
}

export function Contact({ profile }: ContactProps) {
  const t = useTranslations("contact");

  const links = [
    {
      key: "email" as const,
      href: `mailto:${profile.links.email}`,
      label: profile.links.email,
    },
    {
      key: "github" as const,
      href: profile.links.github,
      label: "GitHub",
    },
    {
      key: "linkedin" as const,
      href: profile.links.linkedin,
      label: "LinkedIn",
    },
  ];

  return (
    <section id="contact">
      <div className="mx-auto max-w-3xl px-6 py-20 sm:py-28">
        <SectionHeader label={t("title")} />
        <p className="mb-12 max-w-lg text-base leading-relaxed text-ink-muted sm:text-lg">
          {t("subtitle")}
        </p>
        <ul className="space-y-3">
          {links.map((link) => (
            <li key={link.key}>
              <a
                href={link.href}
                target={link.key === "email" ? undefined : "_blank"}
                rel={link.key === "email" ? undefined : "noopener noreferrer"}
                className="section-panel group flex items-center justify-between rounded-xl px-5 py-4 transition-all hover:shadow-elevated"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-gold">
                  {t(link.key)}
                </span>
                <span className="text-sm font-medium text-ink transition-colors group-hover:text-accent">
                  {link.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
