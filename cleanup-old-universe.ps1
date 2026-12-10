$ErrorActionPreference = 'Stop'
$root = $PSScriptRoot
$page = Join-Path $root 'app\[locale]\page.tsx'
$component = Join-Path $root 'components\KlexUniverse.tsx'
if (-not (Test-Path -LiteralPath $page) -or -not (Test-Path -LiteralPath $component)) {
  throw 'Entpacke das Update zuerst direkt in den Projektordner.'
}
$pageContent = Get-Content -LiteralPath $page -Raw
if ($pageContent -notmatch 'KlexUniverse' -or $pageContent -match '/images/home/hero-orb-') {
  throw 'Das neue Klex Universe ist noch nicht aktiv. Es wird nichts entfernt.'
}
$old = @(
  'hero-bubbles-glass.png',
  'hero-orbs-v2.webp',
  'hero-orb-klex.webp',
  'hero-orb-elixa.webp',
  'hero-orb-reson.webp',
  'hero-orb-noxa.webp',
  'hero-logo-klex.png',
  'hero-logo-elixa.png',
  'hero-logo-reson.png',
  'hero-logo-noxa.png'
)
foreach ($name in $old) {
  $path = Join-Path (Join-Path $root 'public\images\home') $name
  if (Test-Path -LiteralPath $path) {
    Remove-Item -LiteralPath $path
    Write-Host "Entfernt: $name"
  }
}
Write-Host 'Alte Hero-Grafiken entfernt. Original-Logos und Produktseiten wurden nicht verändert.'
