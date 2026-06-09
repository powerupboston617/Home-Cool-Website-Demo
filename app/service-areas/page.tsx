import Link from "next/link";
import EstimateButton from "@/components/sections/EstimateButton";
import { allTowns, regionGroups } from "@/lib/service-areas";
import { business } from "@/lib/content";

export const metadata = {
  title: "Service Areas | HVAC in Plymouth County & South Shore MA",
  description: "Home Town Heating & Cooling serves Plymouth and surrounding South Shore towns with expert HVAC services. Find your town for local heat pump, AC repair, furnace, and maintenance support.",
};

export default function ServiceAreasIndex() {
  return (
    <div className="section pt-12 pb-20">
      <div className="container max-w-6xl">
        <div className="mb-6 flex items-center gap-4 animate-in">
          <div className="h-px w-12 bg-accent-fire" />
          <span className="uppercase tracking-[4px] text-xs font-semibold text-muted">Plymouth County & South Shore</span>
        </div>

        <h1 className="text-5xl md:text-6xl font-semibold tracking-[-0.03em] mb-8 animate-in leading-tight">HVAC Services Across<br className="hidden md:block" /> Plymouth County & the South Shore</h1>

        <div className="max-w-4xl prose prose-neutral dark:prose-invert text-lg leading-relaxed text-foreground/90 mb-12">
          <p>From our base in Plymouth, Home Town Heating & Cooling proudly serves homes and businesses throughout the South Shore and greater Plymouth County. We bring local expertise to coastal properties facing salt air challenges, inland homes with modern efficiency needs, and urban multi-family buildings requiring careful retrofits.</p>
          <p className="mt-4">Our technicians know these communities — the neighborhoods, the housing stock, and the weather patterns that affect your HVAC systems. Browse by area below or contact us for fast service anywhere in our coverage.</p>
        </div>

        <div className="mb-16">
          <EstimateButton
            title="Get a Free Estimate"
            className="btn btn-primary text-base px-8 py-4"
          >
            Get a Free Estimate
          </EstimateButton>
          <p className="mt-3 text-sm text-muted">24/7 emergency service across all areas • {business.phone}</p>
        </div>

        {regionGroups.map((group, idx) => {
          const groupTowns = group.towns
            .map((slug) => allTowns.find((t) => t.slug === slug))
            .filter(Boolean) as typeof allTowns;

          if (groupTowns.length === 0) return null;

          return (
            <section key={idx} className="mb-16 animate-in" style={{ animationDelay: `${idx * 100}ms` }}>
              <div className="mb-8">
                <h2 className="text-3xl font-semibold tracking-tighter mb-2">{group.title}</h2>
                <div className="h-px w-16 bg-accent-ice/60" />
              </div>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {groupTowns.map((town) => (
                  <Link
                    key={town.slug}
                    href={`/service-areas/${town.slug}`}
                    className="card overflow-hidden group hover:border-accent-ice transition-all duration-200 block hover:-translate-y-1"
                  >
                    {town.landmarkImage && (
                      <div className="h-36 overflow-hidden">
                        <img 
                          src={town.landmarkImage} 
                          alt={`Popular landmark in ${town.name}`} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                        />
                      </div>
                    )}
                    <div className="p-6">
                      <div className="font-semibold text-xl mb-2 group-hover:text-accent-ice transition-colors">{town.name}</div>
                      <div className="text-[15px] text-muted mb-4 leading-relaxed line-clamp-3">
                        {town.intro?.[0] || "Local HVAC services tailored to your community."}
                      </div>
                      <span className="inline-flex items-center text-sm font-semibold text-accent-ice group-hover:gap-1.5 gap-1 transition-all">
                        HVAC services in {town.name} <span aria-hidden>→</span>
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}

        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-muted">
            Don't see your town? <Link href="/contact" className="font-medium underline hover:text-accent-ice transition-colors">Contact us</Link> — we serve the broader South Shore and are always expanding our reach from Plymouth.
          </p>
        </div>
      </div>
    </div>
  );
}
