import Link from "next/link";
import Image from "next/image";
import { Flame, Snowflake, Wrench } from "lucide-react";
import { homeContent, business } from "@/lib/content";
import EstimateButton from "@/components/sections/EstimateButton";

export default function Home() {
  return (
    <>
      {/* Hero — Premium dark impact with Fire & Ice accents and custom photography */}
      <section className="relative h-[620px] md:h-[680px] flex items-center overflow-hidden border-b border-border">
        {/* Background Image - generated professional HVAC hero */}
        <div className="absolute inset-0">
          <img 
            src="/images/hero-hvac.jpg" 
            alt="Professional HVAC technician installing modern heat pump system in a contemporary home at twilight with dramatic lighting" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          {/* Strong dark overlay for readability and premium dark theme */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/60" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/70" />
        </div>

        <div className="container relative z-10">
          <div className="max-w-4xl">
            {/* Subtle accent bar */}
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-gradient-to-r from-accent-fire to-accent-ice" />
              <span className="uppercase tracking-[3px] text-xs font-semibold text-white/80">Plymouth, MA</span>
            </div>

            {/* Replaced hero headline text with company logo (hometown_logo.svg) per request.
                sr-only h1 preserves original text for SEO / accessibility / crawlers. */}
            <h1 className="sr-only">{homeContent.hero}</h1>
            <div className="mb-6 animate-in drop-shadow-lg">
              <Image
                src="/hometown_logo.svg"
                alt="Home Town Heating & Cooling"
                width={520}
                height={440}
                className="w-full max-w-[420px] md:max-w-[480px] h-auto"
                priority
              />
            </div>

            <p className="max-w-xl text-xl text-white/90 mb-9 animate-in animate-in-delay-1 drop-shadow">
              Professional heating, cooling, and energy-efficient HVAC solutions for homes and businesses across the South Shore.
            </p>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 animate-in animate-in-delay-2">
              <EstimateButton
                title="Get a Free Estimate"
                className="btn btn-primary text-base px-8 py-3.5 shadow-2xl shadow-accent-fire/50 ring-1 ring-white/20"
              >
                Get a Free Estimate
              </EstimateButton>

              <Link 
                href="/services" 
                className="btn btn-outline text-base px-7 py-3.5 border-white/30 text-white hover:bg-white/10 hover:border-white/50"
              >
                View All Services
              </Link>
            </div>

            <div className="mt-8 flex items-center gap-x-6 text-sm">
              <div className="flex items-center gap-2 text-white/80">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent-ice" />
                {business.phone}
              </div>
              <div className="text-white/60 hidden sm:block">•</div>
              <div className="text-white/80">{business.serviceArea}</div>
            </div>
          </div>
        </div>

        {/* Subtle decorative fire/ice glows on top of image for brand reinforcement */}
        <div className="pointer-events-none absolute -top-20 right-10 h-[380px] w-[380px] rounded-full bg-accent-fire/10 blur-[140px] mix-blend-screen" />
        <div className="pointer-events-none absolute -bottom-20 left-1/4 h-[300px] w-[300px] rounded-full bg-accent-ice/10 blur-[120px] mix-blend-screen" />
      </section>

      {/* HVAC teaser row — Fire & Ice accent cards with better hierarchy */}
      <section className="section bg-surface/60 border-y border-border">
        <div className="container">
          <div className="flex items-end justify-between mb-8 animate-in">
            <div>
              <div className="uppercase tracking-[2.5px] text-xs font-semibold text-muted mb-2">What We Do Best</div>
              <h2 className="text-3xl font-semibold tracking-tighter">HVAC Services</h2>
            </div>
            <Link href="/services" className="hidden md:block text-sm font-medium text-muted hover:text-foreground underline-offset-4 hover:underline">
              Browse full services →
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6 animate-in animate-in-delay-1">
            {/* Heating — Fire accent with custom generated image */}
            <div className="group relative overflow-hidden rounded-[var(--radius)] border border-border bg-surface h-full flex flex-col min-h-[380px]">
              <div className="absolute inset-0">
                <img src="/images/heating-furnace.jpg" alt="Modern high-efficiency gas furnace with warm professional lighting" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black/90" />
              </div>
              <div className="relative z-10 p-7 flex flex-col flex-1">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-accent-fire/90 text-white mb-5 ring-1 ring-white/20">
                  <Flame className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-2xl tracking-tight mb-3 text-white">Heating</h3>
                <p className="text-[15px] text-white/85 leading-relaxed mb-5 flex-1">
                  Stay warm this winter with comprehensive heating services — installation, repair, and maintenance.
                </p>
                <Link href="/services" className="inline-flex items-center text-sm font-semibold text-accent-fire group-hover:gap-1.5 gap-1 transition-all">
                  Explore heating services <span aria-hidden>→</span>
                </Link>
              </div>
            </div>

            {/* Cooling — Ice accent with custom generated image */}
            <div className="group relative overflow-hidden rounded-[var(--radius)] border border-border bg-surface h-full flex flex-col min-h-[380px]">
              <div className="absolute inset-0">
                <img src="/images/cooling-ac.jpg" alt="Professional HVAC technician servicing modern central air conditioning unit with cool blue lighting" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black/90" />
              </div>
              <div className="relative z-10 p-7 flex flex-col flex-1">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-accent-ice/90 text-white mb-5 ring-1 ring-white/20">
                  <Snowflake className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-2xl tracking-tight mb-3 text-white">Cooling</h3>
                <p className="text-[15px] text-white/85 leading-relaxed mb-5 flex-1">
                  {homeContent.coolingTeaser}
                </p>
                <Link href="/services" className="inline-flex items-center text-sm font-semibold text-accent-ice group-hover:gap-1.5 gap-1 transition-all">
                  Explore cooling services <span aria-hidden>→</span>
                </Link>
              </div>
            </div>

            {/* Repair & Maintenance with custom generated image */}
            <div className="group relative overflow-hidden rounded-[var(--radius)] border border-border bg-surface h-full flex flex-col min-h-[380px]">
              <div className="absolute inset-0">
                <img src="/images/repair-technician.jpg" alt="Professional HVAC repair technician working on a furnace system in a utility room" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/70 to-black/90" />
              </div>
              <div className="relative z-10 p-7 flex flex-col flex-1">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-accent-wood/90 text-white mb-5 ring-1 ring-white/20">
                  <Wrench className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-2xl tracking-tight mb-3 text-white">Repair &amp; Maintenance</h3>
                <p className="text-[15px] text-white/85 leading-relaxed mb-5 flex-1">
                  Keep your systems in top condition year-round with expert repair and maintenance.
                </p>
                <Link href="/services" className="inline-flex items-center text-sm font-semibold text-accent-wood group-hover:gap-1.5 gap-1 transition-all">
                  Learn more <span aria-hidden>→</span>
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-6 md:hidden">
            <Link href="/services" className="text-sm font-medium text-muted hover:text-foreground underline-offset-4 hover:underline">
              Browse full services →
            </Link>
          </div>
        </div>
      </section>

      {/* Mission & Values - exact (refined presentation) */}
      <section className="section animate-in animate-in-delay-2">
        <div className="container max-w-3xl">
          <h2 className="text-3xl font-semibold tracking-tighter mb-6">{homeContent.missionTitle}</h2>
          <div className="prose prose-neutral dark:prose-invert max-w-none text-[15.2px] leading-relaxed text-foreground/90 whitespace-pre-line">
            {homeContent.mission}
          </div>
          <div className="mt-8">
            <EstimateButton
              title="Schedule a Free Inspection"
              className="btn btn-secondary"
            >
              Schedule a Free Inspection
            </EstimateButton>
          </div>
        </div>
      </section>
    </>
  );
}
