"use client";

import { useTranslations } from "next-intl";
import type { Profile } from "@/lib/types";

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
    <section id="contact" className="border-t border-stone-200 bg-white">
      <div className="mx-auto max-w-3xl px-6 py-20 sm:py-24">
        <h2 className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
          {t("title")}
        </h2>
        <p className="mb-10 max-w-lg text-base leading-relaxed text-stone-600">
          {t("subtitle")}
        </p>
        <ul className="space-y-4">
          {links.map((link) => (
            <li key={link.key}>
              <a
                href={link.href}
                target={link.key === "email" ? undefined : "_blank"}
                rel={link.key === "email" ? undefined : "noopener noreferrer"}
                className="group flex items-baseline gap-3 text-stone-800 transition-colors hover:text-accent"
              >
                <span className="w-20 shrink-0 text-sm text-stone-400">
                  {t(link.key)}
                </span>
                <span className="text-base group-hover:underline">{link.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
