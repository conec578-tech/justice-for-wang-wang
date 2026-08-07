import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { WarningImage } from "@/components/warning-image";
import { WarningVideo } from "@/components/warning-video";
import { PdfViewer } from "@/components/pdf-viewer";
import { Section, PageHeading, NoticeBox } from "@/components/ui";

type Photo = { alt: string; caption: string };
type VideoEntry = { id: string; body: string };

const contextSrc = [
  "/images/context/wangwang-nursing.jpg",
  "/images/context/wangwang-resting.jpg",
  "/images/context/wangwang-nursing-waterside.jpg",
  "/images/context/drainage-pipe-shelter.jpg",
];

const graphicSrc = [
  "/images/evidence/evidence-01.jpg",
  "/images/evidence/evidence-02.jpg",
  "/images/evidence/evidence-03.jpg",
  "/images/evidence/evidence-04.jpg",
  "/images/evidence/evidence-05.jpg",
  "/images/evidence/evidence-06.jpg",
];

const videoSrc = [
  "/videos/video-1.mp4",
  "/videos/video-2.mp4",
  "/videos/video-3.mp4",
  "/videos/video-4.mp4",
  "/videos/video-5.mp4",
  "/videos/video-6.mp4",
  "/videos/video-7.mp4",
  "/videos/video-8.mp4",
];

export default async function EvidencePage(props: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;
  setRequestLocale(locale);
  const t = await getTranslations("evidence");
  const tw = await getTranslations("warnings");
  const contextPhotos = t.raw("contextPhotos") as Photo[];
  const graphicPhotos = t.raw("graphicPhotos") as Photo[];
  const videos = t.raw("videos") as VideoEntry[];

  return (
    <>
      <Section className="border-b border-border pb-10">
        <PageHeading title={t("title")} />
        <div className="mt-6 max-w-3xl space-y-4">
          <NoticeBox heading={t("disclaimerHeading")}>{t("disclaimerBody")}</NoticeBox>
          <NoticeBox tone="warning">{t("discrepancyNote")}</NoticeBox>
        </div>
      </Section>

      <Section className="border-b border-border">
        <h2 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
          {t("photoHeading")}
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-foreground-muted">
          {t("photoIntro")}
        </p>

        <h3 className="mt-10 text-sm font-semibold uppercase tracking-wide text-foreground-muted">
          {t("contextSubheading")}
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contextPhotos.map((photo, i) => (
            <figure
              key={i}
              className="overflow-hidden rounded-2xl border border-border bg-background-raised"
            >
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={contextSrc[i]}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="border-t border-border/60 px-3 py-2.5 text-xs leading-relaxed text-foreground-muted">
                {photo.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <h3 className="mt-12 text-sm font-semibold uppercase tracking-wide text-foreground-muted">
          {t("graphicSubheading")}
        </h3>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {graphicPhotos.map((photo, i) => (
            <WarningImage
              key={i}
              src={graphicSrc[i]}
              alt={photo.alt}
              caption={photo.caption}
            />
          ))}
        </div>
      </Section>

      <Section className="border-b border-border">
        <h2 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
          {t("videoHeading")}
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-foreground-muted">
          {t("videoIntro")}
        </p>
        <NoticeBox tone="warning">{tw("videoNote")}</NoticeBox>
        <p className="mt-2 text-xs text-foreground-muted/70">{t("videoListNote")}</p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {videos.map((video, i) => (
            <div key={video.id}>
              <WarningVideo src={videoSrc[i]} label={tw("videoLabel")} body={tw("videoWarningBody")} />
              <p className="mt-2.5 font-display text-sm font-semibold text-foreground">
                {video.id}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-foreground-muted">
                {video.body}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-b border-border">
        <h2 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
          {t("documentHeading")}
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-foreground-muted">
          {t("documentBody")}
        </p>
        <div className="mt-6 max-w-3xl">
          <PdfViewer
            src="/documents/appeal-letter.pdf"
            title={t("documentLink")}
            fallbackText={t("documentViewerFallback")}
            downloadLabel={t("documentDownload")}
          />
        </div>
      </Section>

      <Section>
        <NoticeBox tone="warning" heading={t("perpetratorNoteHeading")}>
          {t("perpetratorNoteBody")}
        </NoticeBox>
      </Section>
    </>
  );
}
