"use client";

import { useParams } from "next/navigation";
import NotFoundContent from "@/components/NotFoundContent";

export default function LocalNotFound() {
  const { locale } = useParams<{ locale: string }>();
  return <NotFoundContent locale={locale === "en" ? "en" : "de"} />;
}
