import LegalAddress from "@/components/LegalAddress";
import LegacyLegalPage from "../LegacyLegalPage";
import LegalNoticeContent, { EnglishLiabilitySections } from "@/components/LegalNoticeContent";

export default function ImpressumPage() {
  return (
    <LegacyLegalPage title="Impressum" kicker="Legal Notice / Impressum">
      <LegalNoticeContent locale="de" />

      <section>
        <h2>English Legal Notice</h2>
        <p>
          Provider of this website:
          <br />
          <LegalAddress locale="en" />
        </p>
        <p>E-mail: info.klexstudios@gmail.com</p>
        <p>
          Responsible for the content of this website:
          <br />
          Kimi Kempe, address as stated above.
        </p>
      </section>

      <EnglishLiabilitySections />
    </LegacyLegalPage>
  );
}
