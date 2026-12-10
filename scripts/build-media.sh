#!/bin/sh
# Builds the site's videos and posters from the studio's own Instagram reels kept in .ig-src/
# (downloaded from instagram.com/cinecraft_media1). Usage: sh scripts/build-media.sh
set -e
SRC=.ig-src; OUT=public/media
mkdir -p "$OUT"
enc() { # id start length width out crf
  ffmpeg -v error -y -ss "$2" -t "$3" -i "$SRC/$1.mp4" -an -vf "scale=$4:-2:flags=lanczos,fps=30" \
    -c:v libx264 -profile:v high -pix_fmt yuv420p -crf "$6" -preset slow -movflags +faststart "$OUT/$5.mp4"
  ffmpeg -v error -y -ss "$2" -i "$SRC/$1.mp4" -frames:v 1 -vf "scale=$4:-2:flags=lanczos" -q:v 2 "$OUT/$5.jpg"
}
# the hero: a wide film of a wedding ritual
# (its source has a thin white frame, cropped off; 8 seconds at 25 fps keeps it near 1 MB)
ffmpeg -v error -y -ss 18 -t 8 -i "$SRC/DgPrSk1Tdqu.mp4" -an -vf "crop=1244:664:14:27,scale=1280:-2:flags=lanczos,fps=25" \
  -c:v libx264 -profile:v high -pix_fmt yuv420p -crf 33 -preset veryslow -movflags +faststart "$OUT/hero-wide.mp4"
ffmpeg -v error -y -ss 18 -i "$SRC/DgPrSk1Tdqu.mp4" -frames:v 1 -vf "crop=1244:664:14:27,scale=1280:-2:flags=lanczos" -q:v 2 "$OUT/hero-wide.jpg"
# the brands section: the studio's own promo reel
enc DgxFlQBvaZH 8 12 540 promo 29
# the reels wall: a 6-second preview of each reel, played on hover
for r in DgSKsUTzjKe:4 DgIHTWUzzkY:8 DgXbNxLT48B:22 DgKhWOHzSTS:6 DgfAxFXtU_e:12 DgH7BJGx3G1:14; do
  id=${r%%:*}; t=${r##*:}
  enc "$id" "$t" 6 360 "reel-$id" 31
  # the card's still: the reel's own cover from Instagram
  ffmpeg -v error -y -i "$SRC/$id.jpg" -vf "scale=480:-2:flags=lanczos" -q:v 2 "$OUT/cover-$id.jpg"
  ffmpeg -v error -y -i "$SRC/$id.jpg" -vf "scale=240:-2:flags=lanczos" -q:v 2 "$OUT/cover-$id-240.jpg"
done
# every still to WebP (this ffmpeg has no WebP encoder)
node -e "const s=require('sharp'),f=require('fs');for(const n of f.readdirSync('$OUT'))if(n.endsWith('.jpg'))s('$OUT/'+n).webp({quality:80}).toFile('$OUT/'+n.replace(/jpg$/,'webp')).then(()=>f.unlinkSync('$OUT/'+n))"
