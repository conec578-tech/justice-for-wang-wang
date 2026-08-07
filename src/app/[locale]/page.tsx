import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Container, Section, StatCard, NoticeBox, Eyebrow } from "@/components/ui";

export default async function HomePage(props: { params: Promise<{ locale: string }> }) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations("home");

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0">
          <Image
            src="/images/context/wangwang-nursing.jpg"
            alt=""
            fill
            priority
            className="object-cover object-[50%_30%] opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/40" />
        </div>
        <Container className="relative py-24 sm:py-32">
          <Eyebrow>{t("heroKicker")}</Eyebrow>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-[1.1] text-foreground sm:text-6xl">
            {t("heroTitle")}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-foreground-muted sm:text-lg">
            {t("heroSubtitle")}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/story"
              className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-paper-foreground transition-colors hover:bg-gold-strong"
            >
              {t("ctaStory")}
            </Link>
            <Link
              href="/petition"
              className="rounded-full border border-foreground/30 px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-terracotta hover:text-terracotta-strong"
            >
              {t("ctaPetition")}
            </Link>
          </div>
        </Container>
      </section>

      <Section className="border-b border-border">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard label={t("factDateLabel")} value={t("factDateValue")} />
          <StatCard label={t("factLocationLabel")} value={t("factLocationValue")} />
          <StatCard label={t("factWhoLabel")} value={t("factWhoValue")} />
          <StatCard label={t("factAskLabel")} value={t("factAskValue")} />
        </div>
      </Section>

      <Section className="border-b border-border">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
              {t("missionHeading")}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-foreground-muted sm:text-base">
              {t("missionBody")}
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
              {t("summaryHeading")}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-foreground-muted sm:text-base">
              {t("summaryBody")}
            </p>
            <Link
              href="/story"
              className="mt-4 inline-block text-sm font-semibold text-gold-strong hover:underline"
            >
              {t("summaryLink")} →
            </Link>
          </div>
        </div>
      </Section>

      <Section className="border-b border-border">
        <NoticeBox tone="warning" heading={t("warningHeading")}>
          <p>{t("warningBody")}</p>
          <Link
            href="/evidence"
            className="mt-3 inline-block text-sm font-semibold text-terracotta-strong hover:underline"
          >
            {t("warningLink")} →
          </Link>
        </NoticeBox>
      </Section>

      <Section>
        <h2 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
          {t("helpHeading")}
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <HelpCard title={t("helpCard1Title")} body={t("helpCard1Body")} />
          <HelpCard title={t("helpCard2Title")} body={t("helpCard2Body")} />
          <HelpCard title={t("helpCard3Title")} body={t("helpCard3Body")} />
        </div>
        <Link
          href="/help"
          className="mt-6 inline-block text-sm font-semibold text-gold-strong hover:underline"
        >
          {t("helpLink")} →
        </Link>
      </Section>
    </>
  );
}

function HelpCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-border bg-background-raised p-6">
      <p className="font-display text-lg font-semibold text-foreground">{title}</p>
      <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{body}</p>
    </div>
  );
}
