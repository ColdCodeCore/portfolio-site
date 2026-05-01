#!/usr/bin/env bash
set -euo pipefail

HELPER="${CODEX_HOME:-$HOME/.codex}/skills/.system/imagegen/scripts/remove_chroma_key.py"
PYTHON_BIN="python3"

if [[ -x "$(pwd)/.venv/bin/python" ]]; then
  PYTHON_BIN="$(pwd)/.venv/bin/python"
fi

if [[ ! -f "$HELPER" ]]; then
  echo "Missing helper: $HELPER" >&2
  exit 1
fi

"$PYTHON_BIN" "$HELPER" \
  --soft-matte \
  --transparent-threshold 12 \
  --opaque-threshold 220 \
  --spill-cleanup \
  --edge-contract 1 \
  --edge-feather 0.2 \
  "$@"
