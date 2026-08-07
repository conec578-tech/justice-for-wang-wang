import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, PageHeading, Card, NoticeBox } from "@/components/ui";
import { ContactForm } from "@/components/contact-form";

export default async function ContactPage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");

  return (
    <Section>
      <PageHeading title={t("title")}>{t("intro")}</PageHeading>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-foreground-muted">
              {t("emailLabel")}
            </p>
            <a
              href={`mailto:${t("emailValue")}`}
              className="mt-1 inline-block text-lg font-medium text-gold-strong hover:underline"
            >
              {t("emailValue")}
            </a>
          </div>
          <NoticeBox>{t("mediaNote")}</NoticeBox>
        </div>

        <Card>
          <h2 className="font-display text-xl font-semibold text-foreground">
            {t("formHeading")}
          </h2>
          <div className="mt-5">
            <ContactForm />
          </div>
        </Card>
      </div>
    </Section>
  );
}
