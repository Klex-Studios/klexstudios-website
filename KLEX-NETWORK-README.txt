KLEX NETWORK – isolierter Test

Installation:
1. ZIP direkt in klexstudios-website entpacken.
2. Im PowerShell-Terminal des Projektordners:
   powershell -ExecutionPolicy Bypass -File .\install-klex-network.ps1
3. npm.cmd run dev
4. Startseite bis zum Ende des Manifest-Abschnitts scrollen.
   Klex Network befindet sich direkt vor FAQ.

VOLLSTÄNDIGER RÜCKBAU:
powershell -ExecutionPolicy Bypass -File .\rollback-klex-network.ps1

Der Installer fügt nur einen Import und eine Komponente in der vorhandenen
Startseite ein. Er überschreibt keine bestehende Projektdatei durch eine
mitgelieferte Version. Das bisherige Universe und die Produktseiten bleiben
unangetastet. Der Rückbau entfernt nur die beiden hinzugefügten Zeilen und
die drei neuen Netzwerk-Komponentendateien; andere Änderungen bleiben erhalten.
Die lokale Startseiten-Sicherung dient ausschließlich der Installation.
Sie wird beim Rollback entfernt. Nicht committen.

Keine neuen npm-Abhängigkeiten, kein Supabase, keine Nutzerdaten,
kein Tracking, kein Browser-Speicher, keine Datenbank.

Manuell installieren, falls das Skript nicht ausgeführt werden kann:
Import in app/[locale]/page.tsx:
import KlexNetwork from "@/components/KlexNetwork";
Vor dem FAQ-Abschnitt einfügen:
<KlexNetwork locale={locale} />
Zum Rückbau beide Zeilen entfernen und die drei components/KlexNetwork*-Dateien löschen.
