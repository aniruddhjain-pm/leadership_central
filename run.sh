#!/usr/bin/env bash
set -e

# ── Cars24 Pitstop — local dev runner ──────────────────────────────────────

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT"

# ── 1. Check Node.js ────────────────────────────────────────────────────────
if ! command -v node &>/dev/null; then
  echo "❌  Node.js is not installed. Install it from https://nodejs.org (v18+) and re-run."
  exit 1
fi

NODE_MAJOR=$(node -e "process.stdout.write(String(process.versions.node.split('.')[0]))")
if [ "$NODE_MAJOR" -lt 18 ]; then
  echo "❌  Node.js v18+ required (found v$(node -v)). Please upgrade."
  exit 1
fi

echo "✅  Node.js $(node -v)"

# ── 2. Install npm dependencies ─────────────────────────────────────────────
if [ ! -d "node_modules" ]; then
  echo "📦  Installing dependencies..."
  npm install
else
  echo "✅  node_modules present"
fi

# ── 3. Start Vite dev server ─────────────────────────────────────────────────
echo ""
echo "🚀  Starting dev server → http://localhost:5173"
echo "    Press Ctrl+C to stop."
echo ""
npm run dev
