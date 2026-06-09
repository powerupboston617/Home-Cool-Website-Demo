import EstimateButton from "@/components/sections/EstimateButton";
import { aboutContent } from "@/lib/content";

export const metadata = {
  title: "About Us",
  description:
    "Our mission and values at Home Town Heating & Cooling: exceptional HVAC service, energy-efficient solutions, and top-quality workmanship for homes and businesses in Plymouth, MA.",
};

export default function AboutPage() {
  return (
    <div className="section">
      <div className="container max-w-3xl">
        <div className="uppercase tracking-[3px] text-xs font-semibold text-muted mb-3">Our Promise</div>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-tighter mb-7">{aboutContent.heading}</h1>

        <div className="prose prose-neutral dark:prose-invert max-w-none text-[15.5px] leading-relaxed whitespace-pre-line text-foreground/90">
          {aboutContent.body}
        </div>

        <div className="mt-9">
          <EstimateButton
            title="Schedule a Free Inspection"
            className="btn btn-secondary"
          >
            {aboutContent.cta}
          </EstimateButton>
        </div>
      </div>
    </div>
  );
}
