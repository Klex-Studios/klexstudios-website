$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$page = Join-Path $root 'app\[locale]\page.tsx'
if (-not (Test-Path -LiteralPath $page)) { throw 'Bitte direkt im Projektordner entpacken.' }
foreach ($name in @('KlexNetwork.tsx','KlexNetwork.module.css','KlexNetwork.points.ts')) {
  if (-not (Test-Path -LiteralPath (Join-Path $root ('components\' + $name)))) { throw "Fehlende Datei: $name" }
}
$utf8 = New-Object System.Text.UTF8Encoding($false)
$source = [IO.File]::ReadAllText($page)
$sourceBefore = $source
$nl = if ($source.Contains("`r`n")) { "`r`n" } else { "`n" }
$import = 'import KlexNetwork from "@/components/KlexNetwork";'
$tag = '        <KlexNetwork locale={locale} />'
$hasImport = $source.Contains($import)
$hasTag = $source.Contains($tag)
if ($hasImport -and $hasTag) { Write-Host 'Klex Network ist bereits installiert.'; exit }
if ($hasImport -or $hasTag) { throw 'Klex Network ist nur teilweise installiert. Bitte zuerst Rollback ausfuehren.' }
# Exact anchor: the existing FAQ section, so the hero and all other sections are preserved.
$faq = [regex]::Match($source, '(?m)^\s*<section\s*\r?\n\s*className=\{`\$\{styles\.container\} \$\{styles\.faqSection\}`\}\s*\r?\n')
if (-not $faq.Success) { throw 'FAQ-Abschnitt nicht eindeutig gefunden. Keine Aenderung vorgenommen.' }
$sectionStart = $source.IndexOf('<section', $faq.Index)
$lineStart = $source.LastIndexOf("`n", $sectionStart) + 1
if ($lineStart -lt 1) { throw 'Abschnitt konnte nicht bestimmt werden.' }
$source = $source.Insert($lineStart, $tag + $nl + $nl)
$anchor = [regex]::Match($source, '(?m)^import\s+KlexUniverse\s+from\s+"@/components/KlexUniverse";\s*$')
if (-not $anchor.Success) { throw 'Klex Universe Import nicht gefunden. Keine Aenderung vorgenommen.' }
$i = $source.IndexOf("`n", $anchor.Index)
if ($i -lt 0) { throw 'Import konnte nicht bestimmt werden.' }
$source = $source.Insert($i + 1, $import + $nl)
$backup = Join-Path $root '.klex-network-page-backup.txt'
if (-not (Test-Path -LiteralPath $backup)) { [IO.File]::WriteAllText($backup, $sourceBefore, $utf8) }
[IO.File]::WriteAllText($page, $source, $utf8)
Write-Host 'Klex Network ist installiert. Starte npm.cmd run dev.'
