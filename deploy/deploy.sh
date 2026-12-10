#!/usr/bin/env bash
set -euo pipefail

# Usage:
#   DEPLOY_HOST=user@your-container-ip ./deploy/deploy.sh
# Optional overrides:
#   FRONTEND_DIR=./frontend
#   REMOTE_DIR=/var/www/ares-labs-nitk/dist

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

FRONTEND_DIR="${FRONTEND_DIR:-$ROOT_DIR/frontend}"
REMOTE_HOST="${DEPLOY_HOST:-}"
REMOTE_DIR="${REMOTE_DIR:-/var/www/ares-labs-nitk/dist}"

if [[ -z "$REMOTE_HOST" ]]; then
  echo "Error: Set DEPLOY_HOST (e.g. DEPLOY_HOST=ubuntu@10.0.0.5 ./deploy/deploy.sh)" >&2
  exit 1
fi

echo "==> Building Vite frontend in $FRONTEND_DIR..."
cd "$FRONTEND_DIR"
npm run build

echo "==> Syncing dist/ to $REMOTE_HOST:$REMOTE_DIR..."
rsync -avz --delete "$FRONTEND_DIR/dist/" "$REMOTE_HOST:$REMOTE_DIR/"

echo "==> Reloading Nginx on $REMOTE_HOST..."
ssh "$REMOTE_HOST" "sudo nginx -t && sudo systemctl reload nginx"

echo "==> Deployment complete!"

