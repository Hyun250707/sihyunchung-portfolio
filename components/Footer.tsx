"use client";

import { useTranslations } from "next-intl";

export function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-6 py-8 text-sm text-stone-400 sm:flex-row">
        <p>© {year} Sihyun Chung (Sienna)</p>
        <p>{t("builtWith")}</p>
      </div>
    </footer>
  );
}
