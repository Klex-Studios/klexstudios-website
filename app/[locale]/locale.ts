import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";

export type LocaleProps = { params: Promise<{ locale: string }> };

export async function getLocale(params: LocaleProps["params"]) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}
