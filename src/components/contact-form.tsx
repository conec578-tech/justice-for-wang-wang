"use client";

import { useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const t = useTranslations("contact");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      });
      if (!res.ok) throw new Error("submit_failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-gold/40 bg-gold/10 p-6">
        <p className="font-display text-lg font-semibold text-foreground">
          {t("successHeading")}
        </p>
        <p className="mt-2 text-sm text-foreground-muted">{t("successBody")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="c-name" className="block text-sm font-medium text-foreground">
          {t("formName")}
        </label>
        <input
          id="c-name"
          name="name"
          required
          className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-gold"
        />
      </div>
      <div>
        <label htmlFor="c-email" className="block text-sm font-medium text-foreground">
          {t("formEmail")}
        </label>
        <input
          id="c-email"
          name="email"
          type="email"
          required
          className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-gold"
        />
      </div>
      <div>
        <label htmlFor="c-message" className="block text-sm font-medium text-foreground">
          {t("formMessage")}
        </label>
        <textarea
          id="c-message"
          name="message"
          required
          rows={5}
          className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-gold"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-terracotta-strong">{t("errorBody")}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-gold px-6 py-3 text-sm font-semibold text-paper-foreground transition-colors hover:bg-gold-strong disabled:opacity-60"
      >
        {status === "submitting" ? t("formSubmitting") : t("formSubmit")}
      </button>
    </form>
  );
}
