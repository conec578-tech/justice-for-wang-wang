"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";

export function WarningImage({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption?: string;
}) {
  const t = useTranslations("warnings");
  const [confirmed, setConfirmed] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function handleClick() {
    if (!confirmed) {
      setConfirmed(true);
      return;
    }
    setOpen(true);
  }

  return (
    <>
      <figure className="overflow-hidden rounded-2xl border border-terracotta/40 bg-background-raised">
        <div className="relative aspect-[4/3] w-full">
          <Image
            src={src}
            alt={confirmed ? alt : t("graphicLabel")}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className={`object-cover transition duration-300 ${
              confirmed ? "" : "scale-105 blur-2xl"
            }`}
          />
          <button
            type="button"
            onClick={handleClick}
            className={
              confirmed
                ? "absolute inset-0 flex items-end justify-center bg-gradient-to-t from-black/60 via-transparent to-transparent pb-3 text-paper"
                : "absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/55 p-4 text-center text-paper"
            }
          >
            {confirmed ? (
              <span className="rounded-full bg-black/60 px-3 py-1 text-[11px] font-semibold underline underline-offset-2">
                {t("viewFull")}
              </span>
            ) : (
              <>
                <span className="rounded-full border border-paper/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide">
                  {t("graphicLabel")}
                </span>
                <span className="max-w-[220px] text-xs leading-relaxed text-paper/90">
                  {t("graphicShort")}
                </span>
                <span className="mt-1 text-xs font-semibold underline underline-offset-2">
                  {t("reveal")}
                </span>
              </>
            )}
          </button>
        </div>
        {caption && (
          <figcaption className="border-t border-border/60 px-4 py-3 text-xs leading-relaxed text-foreground-muted">
            {caption}
          </figcaption>
        )}
      </figure>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="absolute right-4 top-4 rounded-full bg-black/60 px-3 py-1.5 text-xs font-semibold text-paper"
          >
            {t("hide")}
          </button>
          <div className="relative h-full max-h-[85vh] w-full max-w-4xl">
            <Image
              src={src}
              alt={alt}
              fill
              sizes="100vw"
              className="object-contain"
              quality={90}
            />
          </div>
        </div>
      )}
    </>
  );
}
