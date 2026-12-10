#!/bin/sh
# Still photographs taken from the studio's own Instagram reels (.ig-src/), into .photo-src/ as
# photographs credited to the studio. Then run: node scripts/build-photos.mjs
set -e
grab() { ffmpeg -v error -y -ss "$2" -i ".ig-src/$1.mp4" -frames:v 1 -q:v 2 ".photo-src/$3.jpg"; }
# a wedding filmed wide (the landscape reel), its white frame cropped off
grabw() { ffmpeg -v error -y -ss "$2" -i ".ig-src/$1.mp4" -frames:v 1 -vf "crop=1244:664:14:27" -q:v 2 ".photo-src/$3.jpg"; }
grabw DgPrSk1Tdqu 9  c-garlands
grabw DgPrSk1Tdqu 21 c-kanyadanam
grabw DgPrSk1Tdqu 27 c-couple-priest
grabw DgPrSk1Tdqu 45 c-blessing
grabw DgPrSk1Tdqu 51 c-couple-smile
grab DgxFlQBvaZH 3   c-promo-host
grab DgfAxFXtU_e 12.5 c-family-stage
grab DgH7BJGx3G1 18  c-event-dance
grab DgH7BJGx3G1 6   c-saree-portrait
grab DgKhWOHzSTS 4   c-couple-outdoor
grab DgIHTWUzzkY 9   c-sisters-dance
grab DgSKsUTzjKe 28  c-couple-garlands
