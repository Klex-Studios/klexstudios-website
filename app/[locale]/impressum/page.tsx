import { getLocale, type LocaleProps } from "../locale";
import type { Metadata } from "next";
import LegalNoticeContent from "@/components/LegalNoticeContent";
import LegalPage from "@/components/LegalPage";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const locale = await getLocale(params);
  return pageMetadata(locale, "impressum");
}

export default async function ImpressumPage({ params }: LocaleProps) {
  const locale = await getLocale(params);
  return <LegalPage locale={locale} kind="impressum"><LegalNoticeContent locale={locale} /></LegalPage>;
}
