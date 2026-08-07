import { getTranslations, setRequestLocale } from "next-intl/server";
import { Section, PageHeading, NoticeBox } from "@/components/ui";

type TimelineItem = { date: string; title: string; body: string };

export default async function TimelinePage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations("timeline");
  const items = t.raw("items") as TimelineItem[];

  return (
    <Section>
      <PageHeading title={t("title")}>
        <NoticeBox>{t("intro")}</NoticeBox>
      </PageHeading>

      <ol className="relative mt-12 max-w-3xl border-l border-border pl-8">
        {items.map((item, i) => (
          <li key={i} className="relative pb-12 last:pb-0">
            <span className="absolute -left-[calc(2rem+5px)] top-1 h-2.5 w-2.5 rounded-full bg-gold-strong ring-4 ring-background" />
            <p className="text-xs font-semibold uppercase tracking-wide text-gold-strong">
              {item.date}
            </p>
            <h2 className="mt-1 font-display text-xl font-semibold text-foreground">
              {item.title}
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-foreground-muted">
              {item.body}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
