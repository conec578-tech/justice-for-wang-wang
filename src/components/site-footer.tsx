import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function SiteFooter() {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");
  const meta = useTranslations("meta");

  return (
    <footer className="border-t border-border bg-background-raised">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="font-display text-lg font-semibold text-foreground">
              {meta("siteName")}
            </p>
            <p className="mt-3 max-w-sm text-sm text-foreground-muted">{t("tagline")}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-foreground-muted">
              {nav("home")}
            </p>
            <nav className="mt-3 flex flex-col gap-2 text-sm">
              <Link href="/story" className="text-foreground-muted hover:text-gold-strong">
                {nav("story")}
              </Link>
              <Link href="/timeline" className="text-foreground-muted hover:text-gold-strong">
                {nav("timeline")}
              </Link>
              <Link href="/evidence" className="text-foreground-muted hover:text-gold-strong">
                {nav("evidence")}
              </Link>
            </nav>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-foreground-muted">
              {nav("help")}
            </p>
            <nav className="mt-3 flex flex-col gap-2 text-sm">
              <Link href="/petition" className="text-foreground-muted hover:text-gold-strong">
                {nav("petition")}
              </Link>
              <Link href="/help" className="text-foreground-muted hover:text-gold-strong">
                {nav("help")}
              </Link>
              <Link href="/contact" className="text-foreground-muted hover:text-gold-strong">
                {nav("contact")}
              </Link>
            </nav>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6">
          <p className="max-w-3xl text-xs leading-relaxed text-foreground-muted/80">
            {t("sourceNote")}
          </p>
          <p className="mt-3 text-xs text-foreground-muted/60">{t("rights")}</p>
        </div>
      </div>
    </footer>
  );
}
