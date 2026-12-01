#!/usr/bin/env bash
# Builds react-app as a library and copies it into the Angular host's public/ folder.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT/react-app"
npm run build:lib
DEST="$ROOT/angular-host/public/react-app"
rm -rf "$DEST" && mkdir -p "$DEST"
cp dist-lib/react-app.js dist-lib/react-app.css "$DEST/"
echo "Copied React bundle to $DEST"
