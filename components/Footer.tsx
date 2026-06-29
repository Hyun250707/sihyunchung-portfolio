"use client";

import { useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-900/5 bg-white/50">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-3 px-6 py-10 text-xs tracking-wide text-stone-400 sm:flex-row">
        <p className="font-serif text-sm text-stone-500">
          © {year} Sihyun Chung
          <span className="text-gold"> · </span>
          Sienna
        </p>
        <p>{t("builtWith")}</p>
      </div>
    </footer>
  );
}
