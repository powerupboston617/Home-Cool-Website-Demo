import { mediaContent, business } from "@/lib/content";

export const metadata = {
  title: "Media",
  description: "Media and contact information for Home Town Heating & Cooling.",
};

export default function MediaPage() {
  return (
    <div className="section">
      <div className="container max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tighter mb-2">Media</h1>

        <div className="mb-6 rounded border border-border bg-surface p-3 text-sm text-muted">
          {mediaContent.note}
        </div>

        <div className="card p-6 md:p-8">
          <div className="mb-6">
            <div className="font-medium">Contact Us</div>
            <div className="text-muted mt-1">Call us: {mediaContent.contactBlock.call}</div>
            <div className="text-muted">{mediaContent.contactBlock.address}</div>
          </div>

          <p className="text-sm text-muted">
            For inquiries, please use the contact page or call us directly.
          </p>
        </div>

        <p className="mt-6 text-xs text-muted">
          For media inquiries please call {business.phone}.
        </p>
      </div>
    </div>
  );
}
