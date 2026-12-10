$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$page = Join-Path $root 'app\[locale]\page.tsx'
if (-not (Test-Path -LiteralPath $page)) { throw 'Bitte im Projektordner ausfuehren.' }
$source = [IO.File]::ReadAllText($page)
# Only remove the exact lines that the installer added; other edits remain intact.
$source = [regex]::Replace($source, '(?m)^import KlexNetwork from "@/components/KlexNetwork";\r?\n', '')
$source = [regex]::Replace($source, '(?m)^        <KlexNetwork locale=\{locale\} />\r?\n(?:\r?\n)?', '')
if ($source -match '\bKlexNetwork\b') { throw 'Es existieren weitere KlexNetwork-Verweise. Keine Dateien wurden geloescht.' }
$utf8 = New-Object System.Text.UTF8Encoding($false)
[IO.File]::WriteAllText($page, $source, $utf8)
foreach ($name in @('KlexNetwork.tsx','KlexNetwork.module.css','KlexNetwork.points.ts')) {
  $target = Join-Path $root ('components\' + $name)
  if (Test-Path -LiteralPath $target) { Remove-Item -LiteralPath $target }
}
$backup = Join-Path $root '.klex-network-page-backup.txt'
if (Test-Path -LiteralPath $backup) { Remove-Item -LiteralPath $backup }
Write-Host 'Klex Network entfernt. Das alte Universe und alle anderen Aenderungen bleiben erhalten.'
