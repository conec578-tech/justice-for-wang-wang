"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export function WarningVideo({
  src,
  label,
  body,
}: {
  src: string;
  label: string;
  body: string;
}) {
  const t = useTranslations("warnings");
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-terracotta/40 bg-background-raised">
      <div className="relative aspect-video w-full bg-black">
        {confirmed ? (
          <video src={src} controls className="h-full w-full" />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center text-paper">
            <span className="rounded-full border border-paper/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide">
              {label}
            </span>
            <span className="max-w-sm text-xs leading-relaxed text-paper/90">{body}</span>
            <button
              type="button"
              onClick={() => setConfirmed(true)}
              className="mt-1 rounded-full bg-paper px-4 py-2 text-xs font-semibold text-black"
            >
              {t("videoConfirm")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
