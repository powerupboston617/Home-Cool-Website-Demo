import TestimonialCard from "@/components/sections/TestimonialCard";
import { reviewsContent } from "@/lib/content";

export const metadata = {
  title: "Customer Reviews",
  description: "What our customers in Plymouth MA are saying about Home Town Heating & Cooling HVAC services.",
};

export default function ReviewsPage() {
  return (
    <div className="section">
      <div className="container max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tighter mb-3">{reviewsContent.heading}</h1>

        <div className="placeholder-warning mb-3 rounded px-3 py-1.5 text-xs inline-block">
          {reviewsContent.placeholderWarning}
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-10">
          {reviewsContent.testimonials.map((t, i) => (
            <TestimonialCard
              key={i}
              quote={t.quote}
              starsSrc="/images/Stars.png"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
