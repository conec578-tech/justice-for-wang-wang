import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Section, PageHeading, Prose, NoticeBox } from "@/components/ui";

export default async function StoryPage(props: { params: Promise<{ locale: string }> }) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations("story");

  return (
    <>
      <Section className="border-b border-border pb-10">
        <PageHeading title={t("title")}>
          <NoticeBox>{t("intro")}</NoticeBox>
        </PageHeading>
      </Section>

      <Section className="border-b border-border">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Prose>
            <h2 className="font-display text-2xl font-semibold text-foreground">
              {t("section1Heading")}
            </h2>
            <p>{t("section1Body")}</p>
          </Prose>
          <StoryImage
            src="/images/context/wangwang-nursing.jpg"
            alt={t("imageAltNursing")}
          />
        </div>
      </Section>

      <Section className="border-b border-border">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <StoryImage
            src="/images/context/drainage-pipe-shelter.jpg"
            alt={t("imageAltShelter")}
            className="lg:order-2"
          />
          <Prose className="lg:order-1">
            <h2 className="font-display text-2xl font-semibold text-foreground">
              {t("section2Heading")}
            </h2>
            <p>{t("section2Body")}</p>
          </Prose>
        </div>
      </Section>

      <Section className="border-b border-border">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Prose>
            <h2 className="font-display text-2xl font-semibold text-foreground">
              {t("section3Heading")}
            </h2>
            <p>{t("section3Body")}</p>
          </Prose>
          <StoryImage
            src="/images/context/wangwang-nursing-waterside.jpg"
            alt={t("imageAltWaterside")}
          />
        </div>
      </Section>

      <Section className="border-b border-border">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <StoryImage
            src="/images/context/wangwang-resting.jpg"
            alt={t("imageAltResting")}
            className="lg:order-2"
          />
          <div className="lg:order-1">
            <Prose>
              <h2 className="font-display text-2xl font-semibold text-foreground">
                {t("section4Heading")}
              </h2>
              <p>{t("section4Body")}</p>
            </Prose>
            <Link
              href="/evidence"
              className="mt-4 inline-block text-sm font-semibold text-terracotta-strong hover:underline"
            >
              {t("evidenceCta")} →
            </Link>
          </div>
        </div>
      </Section>

      <Section>
        <Prose>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            {t("section5Heading")}
          </h2>
          <p>{t("section5Body")}</p>
        </Prose>
      </Section>
    </>
  );
}

function StoryImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-border ${className}`}>
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
    </div>
  );
}
