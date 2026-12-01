#!/bin/sh
# Downloads the HRA female reference organs listed in hra-files.txt into a directory (default research/samples/hra),
# one request a second, and fails if a file's SHA-256 differs from the pinned one. Files already present and matching
# are not downloaded again. Usage: sh scripts/model/fetch_hra.sh [dir]
set -eu

DIR=${1:-research/samples/hra}
mkdir -p "$DIR"
grep -v '^#' scripts/model/hra-files.txt | while read -r sum url; do
  file="$DIR/$(basename "$url")"
  if [ -f "$file" ] && [ "$(shasum -a 256 "$file" | cut -c1-64)" = "$sum" ]; then
    continue
  fi
  curl -fsSL --max-filesize 500000000 -o "$file" "$url"
  sleep 1
  actual=$(shasum -a 256 "$file" | cut -c1-64)
  if [ "$actual" != "$sum" ]; then
    echo "$file: SHA-256 $actual, expected $sum" >&2
    exit 1
  fi
done
echo "HRA files ok in $DIR"
