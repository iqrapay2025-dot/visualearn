import React from "react";
import type { Metadata } from "next";
import { AboutClient } from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "About & Safety — VisualLearn",
  description:
    "How VisualLearn turns teacher lesson notes into simple, checked classroom cards for Nigerian schools.",
};

export default function AboutPage() {
  return <AboutClient />;
}
