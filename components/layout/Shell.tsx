"use client";

import { useState, useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Modal from "@/components/ui/Modal";
import InquiryForm from "@/components/forms/InquiryForm";
import { formContent } from "@/lib/content";

type EstimateDetail = { title?: string };

export default function Shell({ children }: { children: React.ReactNode }) {
  const [isEstimateOpen, setIsEstimateOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState<string>(formContent.estimateTitle);

  const openEstimate = (title?: string) => {
    setModalTitle(title || formContent.estimateTitle);
    setIsEstimateOpen(true);
  };

  const closeEstimate = () => setIsEstimateOpen(false);

  // Allow any page to trigger the shared estimate modal via custom event
  // e.g.  dispatchEvent(new CustomEvent('open-estimate', { detail: { title: 'Schedule a Free Inspection' } }))
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<EstimateDetail>).detail;
      openEstimate(detail?.title);
    };
    window.addEventListener("open-estimate", handler as EventListener);
    return () => window.removeEventListener("open-estimate", handler as EventListener);
  }, []);

  return (
    <>
      <Header onEstimateClick={() => openEstimate(formContent.estimateTitle)} />
      <main className="flex-1">{children}</main>
      <Footer />

      <Modal isOpen={isEstimateOpen} onClose={closeEstimate} title={modalTitle}>
        <InquiryForm
          title={modalTitle}
          submitLabel={
            modalTitle.toLowerCase().includes("inspection")
              ? "Schedule Inspection"
              : "Request Estimate"
          }
          source="modal"
          onSuccess={closeEstimate}
        />
      </Modal>
    </>
  );
}
