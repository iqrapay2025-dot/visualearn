"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { VisualLearnApp } from "@/components/VisualLearnApp";

export function StudioClient({ embedded = false }: { embedded?: boolean }) {
  const searchParams = useSearchParams();
  const sample = searchParams.get("sample");
  return <VisualLearnApp initialSample={sample} embedded={embedded} />;
}
