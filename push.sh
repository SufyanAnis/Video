#!/usr/bin/env bash
# One-shot push to GitHub. Run from inside the nextjs-portfolio folder:
#   bash push.sh
set -e

REMOTE="https://github.com/SufyanAnis/video-portfolio.git"

git init
git add -A
git commit -m "Video editing portfolio — 11 trailers, Next.js"
git branch -M main

# add origin (ignore error if it already exists) then force-set the URL
git remote add origin "$REMOTE" 2>/dev/null || git remote set-url origin "$REMOTE"

git push -u origin main --force
echo ""
echo "Done. Now deploy: https://vercel.com/new  ->  Import 'video-portfolio'  ->  Deploy"
