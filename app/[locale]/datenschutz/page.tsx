import { getLocale, type LocaleProps } from "../locale";
import type { Metadata } from "next";
import PrivacyContent from "@/components/PrivacyContent";
import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata(locale, "privacy");
}

export default async function PrivacyPage({ params }: LocaleProps) {
  const locale = await getLocale(params);
  return <LegalPage locale={locale} kind="privacy"><PrivacyContent locale={locale} /></LegalPage>;
}
