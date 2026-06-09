import Image from "next/image";
import { contactContent, business } from "@/lib/content";
import InquiryForm from "@/components/forms/InquiryForm";
import EstimateButton from "@/components/sections/EstimateButton";

export const metadata = {
  title: "Contact Us",
  description:
    "Contact Home Town Heating & Cooling in Plymouth MA. Address, phone, hours, service area map, FAQ, and send us a message form.",
};

export default function ContactPage() {
  return (
    <div className="section">
      <div className="container max-w-4xl">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tighter mb-3">Contact Us</h1>

        <p className="max-w-2xl text-muted mb-8">{contactContent.intro}</p>

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Details + Map */}
          <div className="lg:col-span-2 space-y-6">
            <div className="card p-6">
              <div className="font-medium mb-2">Call us</div>
              <a href={`tel:${business.phone.replace(/[^\d]/g, "")}`} className="text-xl font-semibold hover:underline">
                {business.phone}
              </a>

              <div className="mt-5">
                <div className="font-medium mb-1">Address</div>
                <div className="text-muted">{contactContent.details.address}</div>
              </div>

              <div className="mt-5">
                <div className="font-medium mb-1">Hours</div>
                <div className="text-muted">{contactContent.details.hours}</div>
              </div>

              <div className="mt-5 text-xs text-muted">{contactContent.ctaPhone}</div>
            </div>

            <div>
              <div className="font-medium mb-2 flex items-center gap-2">
                Service Area Map <span className="text-xs text-muted">(Plymouth County)</span>
              </div>
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden border border-border bg-surface">
                <Image
                  src="/images/plymouth_county_map1.png"
                  alt="Plymouth County, MA service area map for Home Town Heating & Cooling"
                  fill
                  className="object-contain p-4"
                />
              </div>
              <p className="text-[10px] text-muted mt-1">{contactContent.mapNote}</p>
            </div>
          </div>

          {/* Form + CTA */}
          <div className="lg:col-span-3">
            <div className="card p-6 md:p-8">
              <h2 className="text-xl font-semibold mb-1">{contactContent.formTitle}</h2>
              <p className="text-sm text-muted mb-6">Got questions or need service? Send us a message.</p>
              <InquiryForm
                title={contactContent.formTitle}
                submitLabel="Send Message"
                source="contact-page"
              />
            </div>

            <div className="mt-6 text-sm">
              <EstimateButton
                title="Schedule a Free Inspection"
                className="font-medium underline underline-offset-4"
              >
                Or schedule a free inspection: {contactContent.ctaPhone}
              </EstimateButton>
            </div>
          </div>
        </div>

        {/* FAQ exact */}
        <div className="mt-14">
          <h2 className="font-semibold text-xl mb-5">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {contactContent.faq.map((item, idx) => (
              <details key={idx} className="card p-5 group">
                <summary className="font-medium cursor-pointer list-none flex justify-between items-center">
                  {item.q}
                  <span className="text-muted group-open:rotate-180 transition">⌄</span>
                </summary>
                <p className="mt-3 text-muted text-sm leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
