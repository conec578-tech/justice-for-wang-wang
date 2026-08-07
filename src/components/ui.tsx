import type { ReactNode } from "react";

export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={`mx-auto max-w-6xl px-4 sm:px-6 ${className}`}>{children}</div>;
}

export function Section({
  className = "",
  children,
  id,
}: {
  className?: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className={`py-16 sm:py-20 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function Prose({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`max-w-3xl space-y-5 text-[15px] leading-relaxed text-foreground-muted sm:text-base ${className}`}
    >
      {children}
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-strong">
      {children}
    </p>
  );
}

export function PageHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="max-w-3xl">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h1 className="mt-3 font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
        {title}
      </h1>
      {children && <div className="mt-4 text-foreground-muted">{children}</div>}
    </div>
  );
}

export function Card({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`rounded-2xl border border-border bg-background-raised p-6 ${className}`}
    >
      {children}
    </div>
  );
}

export function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-background-raised p-5">
      <p className="text-xs font-semibold uppercase tracking-wide text-gold-strong">
        {label}
      </p>
      <p className="mt-2 font-display text-base font-medium leading-snug text-foreground sm:text-lg">
        {value}
      </p>
    </div>
  );
}

export function NoticeBox({
  tone = "default",
  heading,
  children,
}: {
  tone?: "default" | "warning";
  heading?: string;
  children: ReactNode;
}) {
  const toneClasses =
    tone === "warning"
      ? "border-terracotta/50 bg-terracotta/10"
      : "border-gold/40 bg-gold/10";
  return (
    <div className={`rounded-2xl border p-5 sm:p-6 ${toneClasses}`}>
      {heading && (
        <p className="font-display text-sm font-semibold text-foreground">{heading}</p>
      )}
      <div className="mt-2 text-sm leading-relaxed text-foreground-muted">{children}</div>
    </div>
  );
}
