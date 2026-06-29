"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

const navItems = [
  { href: "#about", key: "about" as const },
  { href: "#projects", key: "projects" as const },
  { href: "#contact", key: "contact" as const },
];

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#fafaf9]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="text-sm font-medium tracking-tight text-stone-900 transition-colors hover:text-accent"
        >
          S.C
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6">
          <ul className="hidden items-center gap-6 sm:flex">
            {navItems.map((item) => (
              <li key={item.key}>
                <a
                  href={item.href}
                  className="text-sm text-stone-600 transition-colors hover:text-stone-900"
                >
                  {t(item.key)}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1 text-sm">
            {routing.locales.map((loc, index) => (
              <span key={loc} className="flex items-center">
                {index > 0 && <span className="mx-1 text-stone-300">|</span>}
                <Link
                  href={pathname}
                  locale={loc}
                  className={
                    loc === locale
                      ? "font-medium text-stone-900"
                      : "text-stone-500 transition-colors hover:text-stone-900"
                  }
                  aria-current={loc === locale ? "true" : undefined}
                >
                  {loc.toUpperCase()}
                </Link>
              </span>
            ))}
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-md p-2 text-stone-600 hover:text-stone-900 sm:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="text-lg leading-none">{menuOpen ? "✕" : "☰"}</span>
          </button>
        </nav>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="border-t border-stone-200 bg-[#fafaf9] px-6 py-4 sm:hidden"
        >
          <ul className="space-y-3">
            {navItems.map((item) => (
              <li key={item.key}>
                <a
                  href={item.href}
                  className="block text-sm text-stone-700 transition-colors hover:text-stone-900"
                  onClick={() => setMenuOpen(false)}
                >
                  {t(item.key)}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
