"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";

type Status = "idle" | "submitting" | "error";

export function PetitionForm() {
  const t = useTranslations("petition");
  const router = useRouter();
  const [status, setStatus] = useState<Status>("idle");
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/petition")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.count === "number") setCount(data.count);
      })
      .catch(() => {});
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch("/api/petition", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          country: data.get("country"),
          email: data.get("email") ?? "",
          comment: data.get("comment") ?? "",
          consent: data.get("consent") === "on",
        }),
      });

      if (!res.ok) throw new Error("submit_failed");
      router.push("/petition/thank-you");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {count !== null && (
        <p className="text-sm font-semibold text-gold-strong">
          {count.toLocaleString()} {t("countLabel")}
        </p>
      )}

      <Field id="name" label={t("formName")} name="name" required />
      <Field id="country" label={t("formCountry")} name="country" required />
      <Field id="email" label={t("formEmail")} name="email" type="email" />

      <div>
        <label htmlFor="comment" className="block text-sm font-medium text-foreground">
          {t("formComment")}
        </label>
        <textarea
          id="comment"
          name="comment"
          rows={3}
          className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-gold"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-foreground-muted">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-0.5 h-4 w-4 shrink-0 rounded border-border accent-gold"
        />
        {t("formConsent")}
      </label>

      {status === "error" && (
        <p className="text-sm text-terracotta-strong">{t("errorBody")}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-full bg-terracotta px-6 py-3 text-sm font-semibold text-paper transition-colors hover:bg-terracotta-strong disabled:opacity-60"
      >
        {status === "submitting" ? t("formSubmitting") : t("formSubmit")}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  name,
  type = "text",
  required = false,
}: {
  id: string;
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-foreground">
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        className="mt-1.5 w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground outline-none focus:border-gold"
      />
    </div>
  );
}
