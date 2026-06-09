import Link from "next/link";
import { business, footerLinks, social } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-surface">
      <div className="container py-10 text-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-10">
          {/* About / Contact */}
          <div>
            <div className="font-semibold tracking-tight mb-2">{business.name}</div>
            <div className="text-muted space-y-0.5">
              <div>{business.address}</div>
              <a href={`tel:${business.phone.replace(/[^\d]/g, "")}`} className="block hover:text-foreground">
                {business.phone}
              </a>
              <a href={`mailto:${business.email}`} className="block hover:text-foreground">
                {business.email}
              </a>
              <div className="pt-1">{business.hours}</div>
            </div>
          </div>

          {/* Site Map */}
          <div>
            <div className="font-medium mb-3 text-foreground">Site Map</div>
            <ul className="space-y-1.5 text-muted">
              {footerLinks.siteMap.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-foreground">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links + Social */}
          <div>
            <div className="font-medium mb-3 text-foreground">Quick Links</div>
            <ul className="space-y-1.5 text-muted mb-6">
              {footerLinks.quick.map((l, idx) => (
                <li key={idx}>
                  {"action" in l && l.action === "modal" ? (
                    <a href="#estimate" className="hover:text-foreground">
                      {l.label}
                    </a>
                  ) : (
                    <Link href={l.href} className="hover:text-foreground">
                      {l.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            <div className="font-medium mb-2 text-foreground">Social</div>
            <div className="flex gap-4 text-muted">
              <a
                href={social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                Facebook
              </a>
              <a
                href={social.x}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                X
              </a>
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                Instagram
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border text-xs text-muted flex flex-col md:flex-row md:items-center gap-2 md:justify-between">
          <div>
            © {year} {business.name} · {business.address} · {business.phone}
          </div>
          <div className="text-[10px] opacity-70">
            Same content, upgraded design. All text from original source.
          </div>
        </div>
      </div>
    </footer>
  );
}
