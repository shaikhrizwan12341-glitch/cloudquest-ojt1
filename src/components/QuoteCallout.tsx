interface QuoteCalloutProps {
  quote: string;
}

export function QuoteCallout({ quote }: QuoteCalloutProps) {
  return (
    <figure className="my-3 rounded-lg bg-purple-tint/50 border border-deep-purple p-4 sm:p-5 flex flex-col gap-2.5">
      <div className="flex items-center gap-2 text-glowing-cyan text-xs font-mono tracking-wide">
        <span className="material-symbols-outlined text-base" aria-hidden="true">
          format_quote
        </span>
        <span>Industry Quote</span>
      </div>
      <blockquote className="font-headline text-base sm:text-lg text-on-surface leading-relaxed">
        “{quote}”
      </blockquote>
    </figure>
  );
}
