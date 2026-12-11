#!/bin/sh
# Renders scripts/share-card.html to public/share.jpg (1200x630), the picture WhatsApp and other apps
# show under a shared link. Needs the design kit's shoot.mjs (headless Chrome) and ffmpeg.
set -e
cd "$(dirname "$0")/.."
S="${TASTE_SKILL:-$HOME/.claude/skills/design-taste-frontend}"
node "$S/scripts/shoot.mjs" --url scripts/share-card.html --w 1200 --h 630 --out .taste-skill/share.png --profile .taste-skill/chrome-share --no-tiles --wait 1500
ffmpeg -loglevel error -y -i .taste-skill/share.png -q:v 3 public/share.jpg
ls -l public/share.jpg
