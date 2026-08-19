#!/usr/bin/env bash
# Margo Advisory dev server control.
#
#   ./dev.sh          start (no-op if already healthy)
#   ./dev.sh stop     stop it
#   ./dev.sh restart  stop then start
#   ./dev.sh status   is it up?
#   ./dev.sh logs     follow the log
#
# Start launches a detached supervisor that relaunches Vite if it crashes.
# Safe to re-run at any time.
#
# Vite is exec'd directly rather than through `npm run dev`: the npm wrapper
# adds a process layer, and killing it orphans the real Vite child, which then
# holds the port and sends the supervisor into an unwinnable restart loop.

set -uo pipefail

PORT="${PORT:-5173}"
HOST="${HOST:-0.0.0.0}"
ROOT="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
RUN_DIR="$ROOT/.dev"
PID_FILE="$RUN_DIR/supervisor.pid"
STOP_FLAG="$RUN_DIR/stop"
LOG="$RUN_DIR/dev.log"
VITE="$ROOT/node_modules/.bin/vite"

# Give up rather than spin if Vite dies immediately this many times in a row.
MAX_FAST_FAILURES=5
FAST_FAILURE_SECS=10

mkdir -p "$RUN_DIR"

c_ok=$'\033[32m'; c_warn=$'\033[33m'; c_err=$'\033[31m'; c_dim=$'\033[2m'; c_off=$'\033[0m'
say()  { printf '%s\n' "$*"; }
ok()   { printf '%s✓%s %s\n' "$c_ok"   "$c_off" "$*"; }
warn() { printf '%s!%s %s\n' "$c_warn" "$c_off" "$*"; }
err()  { printf '%s✗%s %s\n' "$c_err"  "$c_off" "$*" >&2; }
dim()  { printf '%s%s%s\n'   "$c_dim"  "$*" "$c_off"; }

port_busy() { (exec 3<>"/dev/tcp/127.0.0.1/$PORT") 2>/dev/null && { exec 3>&-; return 0; }; return 1; }
responds()  { curl -fsS -o /dev/null --max-time 3 "http://127.0.0.1:$PORT/" 2>/dev/null; }

wait_for_free_port() {           # give the old socket time to release
  for _ in $(seq 1 30); do port_busy || return 0; sleep 0.5; done
  return 1
}

supervisor_pid()   { [[ -f "$PID_FILE" ]] && cat "$PID_FILE" 2>/dev/null; }
supervisor_alive() { local p; p="$(supervisor_pid)"; [[ -n "${p:-}" ]] && kill -0 "$p" 2>/dev/null; }

supervise() {
  rm -f "$STOP_FLAG"
  echo $$ > "$PID_FILE"
  trap 'rm -f "$PID_FILE"' EXIT

  local fails=0
  while [[ ! -f "$STOP_FLAG" ]]; do
    if ! wait_for_free_port; then
      printf '=== port %s still held after 15s; aborting ===\n' "$PORT" >> "$LOG"
      break
    fi

    printf '\n=== vite start %s ===\n' "$(date '+%Y-%m-%d %H:%M:%S')" >> "$LOG"
    local began; began=$SECONDS
    "$VITE" --host "$HOST" --port "$PORT" --strictPort >> "$LOG" 2>&1
    local ran=$(( SECONDS - began ))

    [[ -f "$STOP_FLAG" ]] && break

    if (( ran < FAST_FAILURE_SECS )); then
      fails=$(( fails + 1 ))
    else
      fails=0        # it ran a while, so this is a genuine crash, not a config error
    fi

    if (( fails >= MAX_FAST_FAILURES )); then
      printf '=== vite failed %d times in a row; giving up. Fix the error above, then: ./dev.sh restart ===\n' \
        "$fails" >> "$LOG"
      break
    fi

    printf '=== vite exited after %ds; restarting (%d/%d) ===\n' "$ran" "$fails" "$MAX_FAST_FAILURES" >> "$LOG"
    sleep 2
  done
  rm -f "$PID_FILE" "$STOP_FLAG"
}

cmd_start() {
  if responds; then ok "Already running — http://localhost:$PORT/"; return 0; fi

  if supervisor_alive; then
    warn "Supervisor is up but the server isn't responding; restarting cleanly."
    cmd_stop
  elif port_busy; then
    err "Port $PORT is held by something that isn't responding."
    dim "  Inspect:  ss -ltnp | grep $PORT"
    dim "  Or:       PORT=5174 $0"
    return 1
  fi

  [[ -x "$VITE" ]] || { say "Installing dependencies…"; (cd "$ROOT" && npm install) || return 1; }

  : > "$LOG"
  ( cd "$ROOT" && setsid nohup bash "${BASH_SOURCE[0]}" __supervise >/dev/null 2>&1 </dev/null & )

  printf 'Starting'
  for _ in $(seq 1 40); do
    if responds; then
      printf '\n'; ok "Up — http://localhost:$PORT/"
      dim "  Network: http://$(hostname -I | awk '{print $1}'):$PORT/"
      dim "  Logs:    ./dev.sh logs"
      return 0
    fi
    supervisor_alive || { printf '\n'; err "Supervisor exited. Last lines:"; tail -n 25 "$LOG" >&2; return 1; }
    printf '.'; sleep 0.5
  done
  printf '\n'; err "Not up within 20s. Last lines:"; tail -n 25 "$LOG" >&2; return 1
}

cmd_stop() {
  touch "$STOP_FLAG"
  local p; p="$(supervisor_pid)"
  # setsid made the supervisor a process-group leader, so the negative PID
  # takes Vite down with it — no orphan left holding the port.
  [[ -n "${p:-}" ]] && kill -TERM -- -"$p" 2>/dev/null
  sleep 1
  [[ -n "${p:-}" ]] && kill -KILL -- -"$p" 2>/dev/null
  pkill -f "$ROOT/node_modules/.bin/vite --host $HOST --port $PORT" 2>/dev/null

  for _ in $(seq 1 24); do responds || break; sleep 0.25; done
  rm -f "$PID_FILE" "$STOP_FLAG"
  if responds; then err "Still responding on port $PORT."; return 1; fi
  ok "Stopped."
}

cmd_status() {
  if responds; then
    ok "Running — http://localhost:$PORT/"
    if supervisor_alive; then dim "  supervisor pid $(supervisor_pid) — auto-restarts Vite on crash"
    else                      dim "  no supervisor (started another way; won't auto-restart)"; fi
  else
    warn "Not running."
    supervisor_alive && dim "  stale supervisor pid $(supervisor_pid) — run: ./dev.sh restart"
    dim "  Start it:  ./dev.sh"
  fi
}

case "${1:-start}" in
  start|'')    cmd_start ;;
  stop)        cmd_stop ;;
  restart)     cmd_stop; cmd_start ;;
  status)      cmd_status ;;
  logs)        tail -n 50 -f "$LOG" ;;
  __supervise) supervise ;;   # internal
  *) err "Unknown command: $1"; say "Usage: ./dev.sh [start|stop|restart|status|logs]"; exit 2 ;;
esac
