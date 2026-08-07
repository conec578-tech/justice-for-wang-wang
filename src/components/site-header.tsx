"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

const localeLabels: Record<string, string> = {
  en: "EN",
  zh: "中文",
  id: "ID",
};

export function SiteHeader() {
  const t = useTranslations("nav");
  const meta = useTranslations("meta");
  const pathname = usePathname();
  const locale = useLocale();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/", label: t("home") },
    { href: "/story", label: t("story") },
    { href: "/timeline", label: t("timeline") },
    { href: "/evidence", label: t("evidence") },
    { href: "/help", label: t("help") },
    { href: "/contact", label: t("contact") },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="font-display text-lg font-semibold tracking-tight text-foreground sm:text-xl"
          onClick={() => setOpen(false)}
        >
          {meta("siteName")}
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-gold-strong ${
                  active ? "text-gold-strong" : "text-foreground-muted"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LocaleSwitcher locale={locale} pathname={pathname} />
          <Link
            href="/petition"
            className="rounded-full bg-terracotta px-4 py-2 text-sm font-semibold text-paper transition-colors hover:bg-terracotta-strong"
          >
            {t("signPetition")}
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex items-center justify-center rounded-md border border-border p-2 text-foreground lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            {open ? (
              <path
                d="M4 4L16 16M16 4L4 16"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M2.5 5H17.5M2.5 10H17.5M2.5 15H17.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-border bg-background px-4 pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2.5 text-base font-medium text-foreground-muted hover:bg-background-raised hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex items-center justify-between gap-3">
            <LocaleSwitcher locale={locale} pathname={pathname} />
            <Link
              href="/petition"
              onClick={() => setOpen(false)}
              className="rounded-full bg-terracotta px-4 py-2 text-sm font-semibold text-paper hover:bg-terracotta-strong"
            >
              {t("signPetition")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function LocaleSwitcher({ locale, pathname }: { locale: string; pathname: string }) {
  return (
    <div className="flex items-center gap-1 rounded-full border border-border p-1">
      {routing.locales.map((loc) => (
        <Link
          key={loc}
          href={pathname}
          locale={loc}
          className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
            loc === locale
              ? "bg-gold text-paper-foreground"
              : "text-foreground-muted hover:text-foreground"
          }`}
        >
          {localeLabels[loc] ?? loc}
        </Link>
      ))}
    </div>
  );
}
