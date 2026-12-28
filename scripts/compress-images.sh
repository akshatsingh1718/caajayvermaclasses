#!/bin/sh
# Convert large photos to the two WebP widths the site serves. Needs cwebp.
# Usage: scripts/compress-images.sh photo-1.jpg photo-2.png
set -eu
for f in "$@"; do
  name=$(basename "${f%.*}")
  cwebp -quiet -q 72 -m 6 -resize 1000 0 "$f" -o "public/images/$name.webp"
  cwebp -quiet -q 58 -m 6 -resize 750 0 "$f" -o "public/images/$name-750.webp"
done
