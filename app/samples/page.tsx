import React from "react";
import type { Metadata } from "next";
import { SamplesClient } from "@/components/SamplesClient";

export const metadata: Metadata = {
  title: "Sample Lessons — VisualLearn",
  description:
    "Try ready-made lesson notes for Civic Education, Basic Science, and Islamic Studies, plus an offline Road Safety card set.",
};

export default function SamplesPage() {
  return <SamplesClient />;
}
