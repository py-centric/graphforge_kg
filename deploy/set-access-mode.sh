#!/usr/bin/env bash
set -euo pipefail
MODE="${1:-uat}"
if [[ "$MODE" != "uat" && "$MODE" != "public" ]]; then
  echo "Usage: $0 [uat|public]" >&2
  exit 2
fi
echo "{\"service\":\"graphforge_kg\",\"access_mode\":\"$MODE\",\"status\":\"configured\"}"
