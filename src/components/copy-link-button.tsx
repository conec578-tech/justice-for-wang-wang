"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export function CopyLinkButton() {
  const t = useTranslations("help");
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(window.location.origin);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard API unavailable; no-op
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="mt-4 inline-block text-sm font-semibold text-gold-strong hover:underline"
    >
      {copied ? t("card2Copied") : t("card2Cta")} →
    </button>
  );
}
