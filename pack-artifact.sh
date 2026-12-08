#!/usr/bin/env bash
# The artifact host rejects paths beginning with "_", so Next's _next/ directory
# is renamed and every reference to it rewritten before publishing.
set -euo pipefail
rm -rf out-artifact
cp -r out out-artifact
mv out-artifact/_next out-artifact/next-assets
grep -rlZ '_next' out-artifact --include='*.html' --include='*.js' --include='*.css' --include='*.txt' --include='*.json' 2>/dev/null \
  | xargs -0 -r sed -i 's|/_next/|/next-assets/|g; s|"_next/|"next-assets/|g'
echo "remaining _next refs: $(grep -rl '_next' out-artifact 2>/dev/null | wc -l)"
echo "files: $(find out-artifact -type f | wc -l)"
