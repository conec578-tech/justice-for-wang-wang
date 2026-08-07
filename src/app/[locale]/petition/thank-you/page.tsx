import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, Card } from "@/components/ui";
import { Link } from "@/i18n/navigation";

export default async function PetitionThankYouPage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations("petition");

  return (
    <Section>
      <div className="mx-auto max-w-xl text-center">
        <Card className="border-gold/40 bg-gold/10">
          <h1 className="font-display text-2xl font-semibold text-foreground">
            {t("successHeading")}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-foreground-muted">
            {t("successBody")}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="text-sm font-semibold text-gold-strong hover:underline"
            >
              {t("backHome")}
            </Link>
            <Link
              href="/help"
              className="text-sm font-semibold text-gold-strong hover:underline"
            >
              {t("backHelp")} →
            </Link>
          </div>
        </Card>
      </div>
    </Section>
  );
}
