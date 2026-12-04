# Z plnych ikon v ikony-originaly/ vyrobi orezane PNG pro tisk. Vyzaduje ImageMagick 7.
#   powershell -File scripts/ikony.ps1
#
#   ikony-originaly/zakony/*.png -> game/img/zakony/  ctverec 600x600, bile pozadi
#       (na kartickach zakonu bila zmizi pres mix-blend-mode: multiply)
#   ikony-originaly/tabule/*.png -> game/img/tabule/  pruhledne pozadi
#       (tabule jsou tmave, proto se bile pozadi kolem samolepky odstrani)
#       mustang.png a kolo.png jsou siroke 2:1 -> 1200x600, ostatni 600x600
#   ikony-originaly/titul/*.png  -> game/img/titul/*.webp  sirka 1600 px, pruhledne pozadi zustava
#       (obrazek pod nazvem hry na titulnich stranach)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot

$src = Join-Path $root 'ikony-originaly/zakony'
$dst = Join-Path $root 'game/img/zakony'
if (Test-Path $src) {
  Get-ChildItem $src -Filter *.png | ForEach-Object {
    magick $_.FullName -fuzz 6% -fill white -opaque white -trim +repage -resize 560x560 -background white -gravity center -extent 600x600 -strip (Join-Path $dst $_.Name)
    Write-Host "zakony/$($_.Name)"
  }
}

# Samolepka s pruhlednym pozadim:
# 1) bile pozadi spojene s rohy obrazku -> pruhledne (bila uvnitr ikony zustane)
# 2) kolem ikony jednotny bily okraj samolepky (cte se na tmavem pozadi, schova svetly lem)
function Convert-Sticker($file, $out, $size, $disk, $fuzz = '8%') {
  $w, $h = $size -split 'x' | ForEach-Object { [int]$_ }
  $inner = "$([int]($w * 0.94))x$([int]($h * 0.94))"
  magick $file -alpha set -bordercolor white -border 1 -fuzz $fuzz -fill none -draw 'color 0,0 floodfill' -shave 1x1 -trim +repage `
    -bordercolor none -border 30 '(' +clone -alpha extract -morphology Dilate "Disk:$disk" -background white -alpha shape ')' +swap -background none -layers merge +repage `
    -trim +repage -resize $inner -background none -gravity center -extent $size -strip $out
}

$src = Join-Path $root 'ikony-originaly/tabule'
$dst = Join-Path $root 'game/img/tabule'
if (Test-Path $src) {
  Get-ChildItem $src -Filter *.png | ForEach-Object {
    $size = if ($_.Name -in 'mustang.png', 'kolo.png') { '1200x600' } else { '600x600' }
    Convert-Sticker $_.FullName (Join-Path $dst $_.Name) $size 16
    Write-Host "tabule/$($_.Name)"
  }
}

$src = Join-Path $root 'ikony-originaly/titul'
$dst = Join-Path $root 'game/img/titul'
if (Test-Path $src) {
  Get-ChildItem $src -Filter *.png | ForEach-Object {
    $out = Join-Path $dst ($_.BaseName + '.webp')
    magick $_.FullName -resize '1600x' -strip -quality 88 -define 'webp:alpha-quality=100' $out
    Write-Host "titul/$($_.BaseName).webp"
  }
}
