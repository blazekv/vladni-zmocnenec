# Z plnych portretu v portrety-originaly/*.png vyrobi zmensene JPG pro karty
# do game/img/portrety/ a kopii Turka pro promo web.
# Vyzaduje ImageMagick 7 (prikaz magick).
#   powershell -File scripts/portrety.ps1
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$src  = Join-Path $root 'portrety-originaly'
$dst  = Join-Path $root 'game/img/portrety'

# slot na karte je 46x38 mm; 720x576 px = cca 390 DPI
Get-ChildItem $src -Filter *.png | ForEach-Object {
  $out = Join-Path $dst ($_.BaseName + '.jpg')
  magick $_.FullName -resize '720x576^' -gravity center -extent 720x576 -strip -quality 88 -interlace JPEG $out
  Write-Host "$($_.Name) -> game/img/portrety/$($_.BaseName).jpg"
}

Copy-Item (Join-Path $dst 'turek.jpg') (Join-Path $root 'promo/public/img/turek.jpg') -Force
Write-Host 'turek.jpg -> promo/public/img/turek.jpg'
