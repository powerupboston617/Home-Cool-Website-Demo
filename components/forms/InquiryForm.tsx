"use client";

import { useState } from "react";
import { toast } from "sonner";
import { formContent } from "@/lib/content";

interface InquiryFormProps {
  title?: string;
  submitLabel?: string;
  onSuccess?: () => void;
  source?: string; // for logging which page/cta
}

type FormData = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

export default function InquiryForm({
  title = formContent.defaultTitle,
  submitLabel = formContent.submit,
  onSuccess,
  source = "unknown",
}: InquiryFormProps) {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name as keyof FormData];
        return next;
      });
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof FormData, string>> = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);

    // Honeypot check (simple hidden field - add in JSX)
    // For now assume clean.

    // STUB: Log exactly what would be sent. No backend assumed.
    const payload = {
      ...formData,
      source,
      submittedAt: new Date().toISOString(),
    };

    // TODO: Replace stub with real submission.
    // Options:
    // - POST to /api/inquiry (create it) using Resend / SMTP to mike@hometown.cool
    // - Use Formspree: <form action="https://formspree.io/f/xxxx" method="POST">
    // - Or other provider. Add RESEND_API_KEY etc to .env.local
    console.log("[InquiryForm stub submission]", payload);

    // Simulate network
    await new Promise((r) => setTimeout(r, 420));

    setIsSubmitting(false);
    setSubmitted(true);

    toast.success(formContent.success, {
      description: "We will reply to the email you provided.",
    });

    // Reset after short delay or let parent close
    setTimeout(() => {
      setFormData({ name: "", email: "", phone: "", message: "" });
      setSubmitted(false);
      setErrors({});
      onSuccess?.();
    }, 650);
  };

  if (submitted) {
    return (
      <div className="text-center py-6">
        <p className="text-lg font-medium mb-2">Thank you!</p>
        <p className="text-muted text-sm">
          Your message has been received. We&apos;ll get back to you shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Honeypot - invisible to humans, bots may fill */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div>
        <label htmlFor="name">{formContent.fields.name} *</label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          required
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name && (
          <div id="name-error" className="error">
            {errors.name}
          </div>
        )}
      </div>

      <div>
        <label htmlFor="email">{formContent.fields.email} *</label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && (
          <div id="email-error" className="error">
            {errors.email}
          </div>
        )}
      </div>

      <div>
        <label htmlFor="phone">{formContent.fields.phone}</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          placeholder="(774) 555-0123"
        />
      </div>

      <div>
        <label htmlFor="message">{formContent.fields.message} *</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          value={formData.message}
          onChange={handleChange}
          required
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? "message-error" : undefined}
        />
        {errors.message && (
          <div id="message-error" className="error">
            {errors.message}
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn btn-primary w-full mt-2"
      >
        {isSubmitting ? "Sending..." : submitLabel}
      </button>

      <p className="text-[10px] text-muted text-center pt-1">
        This is currently a stub. Form data is logged to console only.
      </p>
    </form>
  );
}
