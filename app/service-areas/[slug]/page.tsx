import Link from "next/link";
import EstimateButton from "@/components/sections/EstimateButton";
import { towns } from "@/lib/service-areas";
import { business } from "@/lib/content";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return Object.keys(towns).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const town = towns[slug];
  if (!town) return { title: "Not Found" };
  return {
    title: town.title,
    description: town.description,
  };
}

export default async function TownHVACPage({ params }: Props) {
  const { slug } = await params;
  const town = towns[slug];

  if (!town) {
    notFound();
  }

  const existingNearby = town.nearby.filter((n) => towns[n.slug]);

  const schema = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "name": "Home Town Heating & Cooling",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": business.address.split(",")[0].trim(),
      "addressLocality": "Plymouth",
      "addressRegion": "MA",
      "postalCode": "02360",
      "addressCountry": "US",
    },
    "areaServed": {
      "@type": "City",
      "name": town.name,
    },
    "telephone": business.phone,
    "url": `https://hometown.cool/service-areas/${town.slug}`,
    "description": town.description,
    "openingHours": "Mo-Fr 07:00-15:00",
  };

  return (
    <div className="section">
      <div className="container max-w-4xl">
        {/* Optional visual header using the landmark image from the service areas cards (for Duxbury, Marshfield, Hingham etc.) or fallback */}
        {(town.landmarkImage || town.region.includes("Coastal")) && (
          <div className="relative mb-8 aspect-[16/7] rounded-2xl overflow-hidden border border-border group">
            <img 
              src={town.landmarkImage || "/images/hero-hvac.jpg"} 
              alt={`Popular landmark in ${town.name}, MA`} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/30" />
          </div>
        )}

        <div className="mb-3 flex items-center gap-3 animate-in">
          <div className="h-px w-8 bg-accent-fire" />
          <span className="uppercase tracking-[3px] text-[10px] font-semibold text-muted">
            Plymouth County • {town.region.split(" • ")[0] || "Local"}
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-semibold tracking-[-0.025em] mb-4 animate-in">
          {town.h1}
        </h1>

        <div className="max-w-3xl prose prose-neutral dark:prose-invert text-[15.5px] leading-relaxed text-foreground/90 mb-8">
          {town.intro.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>

        <div className="mb-10">
          <EstimateButton
            title={`Schedule Free Estimate in ${town.name}`}
            className="btn btn-primary"
          >
            Get a Free Estimate for Your {town.name} Home
          </EstimateButton>
          <p className="mt-2 text-sm text-muted">
            24/7 emergency service available for {town.name} • {business.phone}
          </p>
        </div>

        {/* Google Map for the town (using the same landmark image in the header above for these coastal towns) */}
        {town.mapQuery && (
          <div className="mb-10">
            <h2 className="text-2xl font-semibold tracking-tighter mb-4">Location in {town.name}</h2>
            <div className="card p-1 overflow-hidden">
              <iframe
                src={`https://www.google.com/maps?q=${encodeURIComponent(town.mapQuery)}&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '320px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Interactive map centered on ${town.mapQuery}`}
                className="rounded-xl"
              ></iframe>
            </div>
            <p className="text-[10px] text-muted mt-1.5 text-center">Map centered near a popular landmark in {town.name}, MA</p>
          </div>
        )}

        {/* Town-Specific Challenges */}
        <h2 className="text-2xl font-semibold tracking-tighter mb-6">{town.challengesTitle}</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {town.challenges.map((ch, i) => (
            <div key={i} className="card p-6">
              <h3 className="font-semibold mb-2 text-accent-fire">{ch.title}</h3>
              <p className="text-muted text-sm">{ch.body}</p>
            </div>
          ))}
        </div>

        {/* Services with local twists */}
        <h2 className="text-2xl font-semibold tracking-tighter mb-6">{town.servicesIntro}</h2>
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {town.services.map((svc, i) => (
            <div key={i} className="card p-6 border-l-4 border-accent-fire">
              <h3 className="font-semibold mb-2">{svc.title}</h3>
              <p className="text-muted text-sm">{svc.body}</p>
            </div>
          ))}
        </div>

        {/* Why Us */}
        <h2 className="text-2xl font-semibold tracking-tighter mb-6">Why {town.name} Homeowners &amp; Businesses Choose Home Town</h2>
        <ul className="space-y-3 mb-10 text-[15px] text-foreground/90">
          {town.whyUs.map((item, i) => (
            <li key={i}>• {item}</li>
          ))}
        </ul>

        {/* Nearby Towns */}
        <h2 className="text-2xl font-semibold tracking-tighter mb-4">HVAC Services in Nearby Towns</h2>
        <div className="flex flex-wrap gap-3 mb-10 text-sm">
          {existingNearby.map((n, i) => (
            <Link key={i} href={`/service-areas/${n.slug}`} className="underline hover:text-accent-ice">
              {n.name} HVAC
            </Link>
          ))}
          <Link href="/service-areas" className="underline hover:text-accent-ice">
            All Service Areas
          </Link>
        </div>

        {/* NAP + final CTA */}
        <div className="card p-6">
          <p className="font-medium mb-1">Home Town Heating &amp; Cooling — Serving {town.name} from Plymouth</p>
          <p className="text-muted text-sm mb-3">
            {business.address} • {business.phone} • {business.hours}
          </p>
          <EstimateButton
            title={`Schedule Free Estimate in ${town.name}`}
            className="btn btn-primary"
          >
            Request Your Free {town.name} HVAC Estimate
          </EstimateButton>
        </div>

        {/* JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </div>
    </div>
  );
}
