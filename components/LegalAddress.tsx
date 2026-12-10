import type { Locale } from "@/lib/i18n";

export default function LegalAddress({ locale }: { locale: Locale }) {
  return (
    <>
      Kimi Kempe
      <br />
      Schlickelder Straße 294
      <br />
      49479 Ibbenbüren
      <br />
      {locale === "de" ? "Deutschland" : "Germany"}
    </>
  );
}
