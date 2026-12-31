#!/usr/bin/env bash
set -euo pipefail

app_port="${TASKS_MCP_TEST_PORT:-38082}"
mongo_port="${TASKS_MCP_TEST_MONGO_PORT:-38083}"
scratch="$(mktemp -d)"
mongo_container=""
app_pid=""
cleanup() {
  if [ -n "$app_pid" ]; then kill "$app_pid" 2>/dev/null || true; fi
  if [ -n "$mongo_container" ]; then docker stop "$mongo_container" >/dev/null; fi
  rm -f "$scratch/server.log"
  rmdir "$scratch"
}
trap cleanup EXIT

mongo_container="$(docker run --rm -d -p "127.0.0.1:${mongo_port}:27017" mongo:8 --replSet tasks-mcp-test --bind_ip_all)"
for attempt in $(seq 1 30); do
  if docker exec "$mongo_container" mongosh --quiet --eval 'quit(db.adminCommand({ping:1}).ok === 1 ? 0 : 1)' >/dev/null 2>&1; then break; fi
  sleep 1
done
docker exec "$mongo_container" mongosh --quiet --eval 'rs.initiate({_id:"tasks-mcp-test",members:[{_id:0,host:"localhost:27017"}]})' >/dev/null
for attempt in $(seq 1 30); do
  if docker exec "$mongo_container" mongosh --quiet --eval 'quit(db.hello().isWritablePrimary ? 0 : 1)' >/dev/null 2>&1; then break; fi
  sleep 1
done

export BETTER_AUTH_URL="http://127.0.0.1:$app_port"
export BETTER_AUTH_SECRET="dalis-mcp-test-credentials-for-local-checks"
export GOOGLE_CLIENT_ID="fixture"
export GOOGLE_CLIENT_SECRET="fixture"
export ALLOWED_EMAILS="mcp-first@example.com,mcp-second@example.com"
export CHATGPT_CLIENT_ID="dalis-mcp-test"
export CHATGPT_CLIENT_SECRET="private-fixture-only"
export CHATGPT_REDIRECT_URI="https://chatgpt.com/connector/oauth/test"
export MONGODB_URI="mongodb://127.0.0.1:$mongo_port/?directConnection=true"
export MONGODB_DB="dalis-mcp-test-$(date +%s)"

bun run build --filter=@damaca/dalis-tasks-events
cd apps/dalis-tasks-events
bun run --bun next start --hostname 127.0.0.1 --port "$app_port" > "$scratch/server.log" 2>&1 &
app_pid=$!
for attempt in $(seq 1 60); do
  if curl -fsS "$BETTER_AUTH_URL/.well-known/oauth-protected-resource/api/integrations/mcp" >/dev/null 2>&1; then break; fi
  if ! kill -0 "$app_pid" 2>/dev/null; then cat "$scratch/server.log"; exit 1; fi
  sleep 1
done

if ! bun --no-env-file --conditions=react-server test/mcp-http.ts; then
  cat "$scratch/server.log"
  exit 1
fi
