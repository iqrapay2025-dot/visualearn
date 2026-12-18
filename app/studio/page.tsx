import React, { Suspense } from "react";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { StudioClient } from "@/components/StudioClient";

export const metadata: Metadata = {
  title: "Card Studio — VisualLearn",
  description:
    "Paste a teacher's lesson note or upload PDF, DOCX, PPTX, TXT or photo files to generate source-checked classroom picture cards.",
};

export default function StudioPage() {
  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <SiteHeader />
      <Suspense fallback={<div style={{ padding: "48px 20px", textAlign: "center" }}>Loading Card Studio...</div>}>
        <StudioClient />
      </Suspense>
      <SiteFooter />
    </div>
  );
}
