#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
INCOMING_DIR="${1:-$ROOT_DIR/workflows/icon-transparent/incoming}"
OUTPUT_DIR="${2:-$ROOT_DIR/workflows/icon-transparent/output}"

if [[ ! -d "$INCOMING_DIR" ]]; then
  echo "Incoming folder not found: $INCOMING_DIR" >&2
  exit 1
fi

mkdir -p "$OUTPUT_DIR"

shopt -s nullglob
files=("$INCOMING_DIR"/*.png "$INCOMING_DIR"/*.webp)
shopt -u nullglob

if [[ ${#files[@]} -eq 0 ]]; then
  echo "No .png or .webp files found in: $INCOMING_DIR" >&2
  exit 1
fi

for file in "${files[@]}"; do
  base="$(basename "$file")"
  stem="${base%.*}"
  out="$OUTPUT_DIR/${stem}-transparent.png"

  echo "Processing $base"
  bash "$ROOT_DIR/scripts/icon-cutout.sh" \
    --input "$file" \
    --out "$out" \
    --auto-key border \
    --force
done

echo "Done. Transparent assets saved to: $OUTPUT_DIR"
