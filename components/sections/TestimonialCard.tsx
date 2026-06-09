interface TestimonialCardProps {
  quote: string;
  starsSrc?: string;
}

export default function TestimonialCard({ quote, starsSrc }: TestimonialCardProps) {
  return (
    <div className="card p-6">
      {starsSrc && (
        <div className="mb-3 opacity-90">
          <img src={starsSrc} alt="5 star rating" className="h-4 w-auto" />
        </div>
      )}
      <blockquote className="text-[15px] leading-relaxed text-foreground/90">
        “{quote}”
      </blockquote>
      <div className="mt-4 text-xs uppercase tracking-[1px] text-muted">— Customer</div>
    </div>
  );
}
