"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

const navItems = [
  { href: "#about", key: "about" as const },
  { href: "#experience", key: "experience" as const },
  { href: "#projects", key: "projects" as const },
  { href: "#contact", key: "contact" as const },
];

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-900/5 bg-white/75 backdrop-blur-xl backdrop-saturate-150">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-serif text-base tracking-tight text-ink transition-colors hover:text-accent"
        >
          Sihyun<span className="text-gold">.</span>
        </Link>

        <nav className="flex items-center gap-4 sm:gap-8">
          <ul className="hidden items-center gap-8 sm:flex">
            {navItems.map((item) => (
              <li key={item.key}>
                <a
                  href={item.href}
                  className="link-subtle text-[0.8125rem] font-medium tracking-wide"
                >
                  {t(item.key)}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center rounded-full border border-stone-900/8 bg-white/60 px-1 py-0.5 text-xs">
            {routing.locales.map((loc) => (
              <Link
                key={loc}
                href={pathname}
                locale={loc}
                className={`rounded-full px-2.5 py-1 transition-all ${
                  loc === locale
                    ? "bg-ink text-white shadow-sm"
                    : "text-stone-500 hover:text-stone-800"
                }`}
                aria-current={loc === locale ? "true" : undefined}
              >
                {loc.toUpperCase()}
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg p-2 text-stone-600 transition-colors hover:bg-stone-900/5 sm:hidden"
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
          className="border-t border-stone-900/5 bg-white/95 px-6 py-4 backdrop-blur-xl sm:hidden"
        >
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.key}>
                <a
                  href={item.href}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-900/5"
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
