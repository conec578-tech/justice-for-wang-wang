export function PdfViewer({
  src,
  title,
  fallbackText,
  downloadLabel,
}: {
  src: string;
  title: string;
  fallbackText: string;
  downloadLabel: string;
}) {
  return (
    <div>
      <div className="overflow-hidden rounded-2xl border border-border bg-background-raised">
        <object
          data={`${src}#view=FitH`}
          type="application/pdf"
          title={title}
          className="h-[70vh] w-full sm:h-[80vh]"
        >
          <div className="flex h-[50vh] flex-col items-center justify-center gap-3 p-6 text-center">
            <p className="text-sm text-foreground-muted">{fallbackText}</p>
            <a href={src} className="text-sm font-semibold text-gold-strong hover:underline">
              {downloadLabel} →
            </a>
          </div>
        </object>
      </div>
      <a
        href={src}
        download
        className="mt-4 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-gold"
      >
        {downloadLabel}
      </a>
    </div>
  );
}
