import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, PageHeading, Card } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { CopyLinkButton } from "@/components/copy-link-button";

export default async function HelpPage(props: { params: Promise<{ locale: string }> }) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations("help");

  return (
    <Section>
      <PageHeading title={t("title")}>{t("intro")}</PageHeading>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Card>
          <p className="font-display text-lg font-semibold text-foreground">
            {t("card1Title")}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
            {t("card1Body")}
          </p>
          <Link
            href="/petition"
            className="mt-4 inline-block text-sm font-semibold text-gold-strong hover:underline"
          >
            {t("card1Cta")} →
          </Link>
        </Card>

        <Card>
          <p className="font-display text-lg font-semibold text-foreground">
            {t("card2Title")}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
            {t("card2Body")}
          </p>
          <CopyLinkButton />
        </Card>

        <Card>
          <p className="font-display text-lg font-semibold text-foreground">
            {t("card3Title")}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
            {t("card3Body")}
          </p>
          <a
            href="/documents/appeal-letter.pdf"
            className="mt-4 inline-block text-sm font-semibold text-gold-strong hover:underline"
          >
            {t("card3Cta")} →
          </a>
        </Card>

        <Card>
          <p className="font-display text-lg font-semibold text-foreground">
            {t("card4Title")}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
            {t("card4Body")}
          </p>
        </Card>

        <Card>
          <p className="font-display text-lg font-semibold text-foreground">
            {t("card5Title")}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
            {t("card5Body")}
          </p>
        </Card>

        <Card className="border-gold/40 bg-gold/10">
          <p className="font-display text-lg font-semibold text-foreground">
            {t("card6Title")}
          </p>
          <p className="mt-2 text-sm leading-relaxed text-foreground-muted">
            {t("card6Body")}
          </p>
        </Card>
      </div>
    </Section>
  );
}
