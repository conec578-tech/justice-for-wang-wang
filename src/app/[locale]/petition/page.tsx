import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, PageHeading, Card } from "@/components/ui";
import { PetitionForm } from "@/components/petition-form";

export default async function PetitionPage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations("petition");

  return (
    <Section>
      <PageHeading title={t("title")}>{t("intro")}</PageHeading>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
        <div>
          <h2 className="font-display text-xl font-semibold text-foreground">
            {t("askHeading")}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-foreground-muted">
            {t("askBody")}
          </p>
        </div>

        <Card>
          <h2 className="font-display text-xl font-semibold text-foreground">
            {t("formHeading")}
          </h2>
          <div className="mt-5">
            <PetitionForm />
          </div>
        </Card>
      </div>
    </Section>
  );
}
