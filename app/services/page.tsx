import Link from "next/link";
import ServiceCard from "@/components/sections/ServiceCard";
import EstimateButton from "@/components/sections/EstimateButton";
import { servicesContent } from "@/lib/content";

export const metadata = {
  title: "Services",
  description:
    "Comprehensive heating, cooling, repair, maintenance, energy upgrades and indoor air quality solutions in Plymouth MA and the South Shore.",
};

const iconMap: Record<string, string> = {
  "Heating System Installation": "/images/hvac-icon-02.png",
  "Heating System Repair": "/images/hvac-icon-03-1.png",
  "Heating System Maintenance": "/images/hvac-icon-024-1.png",
  "Emergency Heating Services": "/images/hvac-icon-025-1.png",
  "Energy-Efficient Upgrades": "/images/hvac-icon-026-1.png",
  "Indoor Air Quality Solutions": "/images/hvac-icon-027-1.png",
  "Air Conditioning Repair": "/images/hvac-icon-028-1.png",
};

export default function ServicesPage() {
  return (
    <div className="section">
      <div className="container">
        <div className="mb-3 flex items-center gap-3 animate-in">
          <div className="h-px w-8 bg-accent-fire" />
          <span className="uppercase tracking-[3px] text-[10px] font-semibold text-muted">Expertise</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-semibold tracking-[-0.025em] mb-4 animate-in animate-in-delay-1">Services</h1>

        <div className="max-w-2xl mb-8">
          <p className="text-[17px] text-muted leading-relaxed">{servicesContent.intro}</p>
          <div className="mt-5 flex items-center gap-3">
            <EstimateButton
              title="Schedule a Free Inspection"
              className="btn btn-secondary"
            >
              Schedule a Free Inspection
            </EstimateButton>
            <span className="text-xs text-muted pl-1">{servicesContent.ctaNote}</span>
          </div>
        </div>

        {/* Visual showcase with custom generated professional imagery */}
        <div className="grid md:grid-cols-2 gap-4 mb-10 animate-in">
          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-border group">
            <img src="/images/heating-furnace.jpg" alt="High-efficiency heating system installation" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/20" />
            <div className="absolute bottom-0 left-0 p-6">
              <div className="uppercase tracking-widest text-xs text-accent-fire font-semibold mb-1">Fire</div>
              <div className="text-white text-2xl font-semibold tracking-tight">Heating Systems</div>
            </div>
          </div>
          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-border group">
            <img src="/images/cooling-mini-split.jpg" alt="Modern ductless cooling system in a premium residential setting" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-black/20" />
            <div className="absolute bottom-0 left-0 p-6">
              <div className="uppercase tracking-widest text-xs text-accent-ice font-semibold mb-1">Ice</div>
              <div className="text-white text-2xl font-semibold tracking-tight">Cooling Systems</div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6 animate-in animate-in-delay-1">
          {servicesContent.services.map((svc) => {
            const isFire = /heating|emergency/i.test(svc.title);
            const isIce = /cooling|air conditioning|air quality/i.test(svc.title);
            return (
              <ServiceCard
                key={svc.title}
                title={svc.title}
                body={svc.body}
                iconSrc={iconMap[svc.title]}
                iconAlt={svc.title}
                accent={isFire ? 'fire' : isIce ? 'ice' : 'default'}
              />
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link href="/contact" className="btn btn-outline">
            Contact us for a custom quote
          </Link>
        </div>
      </div>
    </div>
  );
}
