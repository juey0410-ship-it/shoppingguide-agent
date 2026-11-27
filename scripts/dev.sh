#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
WEB_PORT="${WEB_PORT:-3000}"
AGENT_PORT="${AGENT_PORT:-8001}"
MALL_PORT="${MALL_PORT:-8002}"
PYTHON="${PYTHON:-python3}"

pids=()

cleanup() {
  trap - EXIT INT TERM
  for pid in "${pids[@]:-}"; do
    kill "$pid" 2>/dev/null || true
  done
  wait 2>/dev/null || true
}

trap cleanup EXIT INT TERM

if [[ ! -d "$ROOT_DIR/web/node_modules" ]]; then
  echo "web/node_modules is missing. Run: make install" >&2
  exit 1
fi

echo "Starting mall-service on http://127.0.0.1:${MALL_PORT}"
(
  cd "$ROOT_DIR/mall-service"
  exec "$PYTHON" -m uvicorn mall_service.main:app \
    --host 127.0.0.1 \
    --port "$MALL_PORT" \
    --reload
) &
pids+=("$!")

echo "Starting agent-service on http://127.0.0.1:${AGENT_PORT}"
(
  cd "$ROOT_DIR/agent-service"
  exec env AGENT_MALL_SERVICE_URL="http://127.0.0.1:${MALL_PORT}" \
    "$PYTHON" -m uvicorn agent_service.main:app \
    --host 127.0.0.1 \
    --port "$AGENT_PORT" \
    --reload
) &
pids+=("$!")

echo "Starting web on http://127.0.0.1:${WEB_PORT}"
(
  cd "$ROOT_DIR/web"
  exec env \
    AGENT_SERVICE_URL="http://127.0.0.1:${AGENT_PORT}" \
    MALL_SERVICE_URL="http://127.0.0.1:${MALL_PORT}" \
    npm run dev -- --hostname 127.0.0.1 --port "$WEB_PORT"
) &
pids+=("$!")

echo "Status page: http://127.0.0.1:${WEB_PORT}/status"
wait
