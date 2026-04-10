#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
INPUT_FILE="$SCRIPT_DIR/batch-input.tsv"
STATE_FILE="$SCRIPT_DIR/batch-state.tsv"
PROMPT_FILE="$SCRIPT_DIR/batch-prompt.md"
WORKER_SCRIPT="$SCRIPT_DIR/run-worker.mjs"
LOGS_DIR="$SCRIPT_DIR/logs"
TRACKER_DIR="$SCRIPT_DIR/tracker-additions"
REPORTS_DIR="$PROJECT_DIR/reports"
LOCK_FILE="$SCRIPT_DIR/batch-runner.pid"

PARALLEL=1
DRY_RUN=false
MAX_RETRIES=2

usage() {
  cat <<'USAGE'
grant-ops batch runner

Usage: batch-runner.sh [OPTIONS]

Options:
  --parallel N     Number of workers to run in parallel
  --dry-run        Show what would run
  --max-retries N  Maximum retries per item
  -h, --help       Show help
USAGE
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --parallel) PARALLEL="$2"; shift 2 ;;
    --dry-run) DRY_RUN=true; shift ;;
    --max-retries) MAX_RETRIES="$2"; shift 2 ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown option: $1"; exit 1 ;;
  esac
done

check_prereqs() {
  [[ -f "$INPUT_FILE" ]] || { echo "Missing $INPUT_FILE"; exit 1; }
  [[ -f "$PROMPT_FILE" ]] || { echo "Missing $PROMPT_FILE"; exit 1; }
  [[ -f "$WORKER_SCRIPT" ]] || { echo "Missing $WORKER_SCRIPT"; exit 1; }
  mkdir -p "$LOGS_DIR" "$TRACKER_DIR" "$REPORTS_DIR"
}

init_state() {
  if [[ ! -f "$STATE_FILE" ]]; then
    printf 'id\turl\tstatus\tstarted_at\tcompleted_at\treport_num\tscore\terror\tretries\n' > "$STATE_FILE"
  fi
}

next_report_num() {
  local max_num=0
  for f in "$REPORTS_DIR"/*.md; do
    [[ -f "$f" ]] || continue
    local base num
    base=$(basename "$f")
    num="${base%%-*}"
    num=$((10#$num))
    if (( num > max_num )); then
      max_num=$num
    fi
  done
  printf '%03d' $((max_num + 1))
}

set_state() {
  local id="$1" url="$2" status="$3" started="$4" completed="$5" report_num="$6" score="$7" error="$8" retries="$9"
  local tmp="${STATE_FILE}.tmp"
  awk -F'\t' -v id="$id" '$1 != id { print $0 }' "$STATE_FILE" > "$tmp" || true
  printf '%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\t%s\n' \
    "$id" "$url" "$status" "$started" "$completed" "$report_num" "$score" "$error" "$retries" >> "$tmp"
  {
    echo -e 'id\turl\tstatus\tstarted_at\tcompleted_at\treport_num\tscore\terror\tretries'
    tail -n +2 "$tmp" 2>/dev/null || true
  } > "$STATE_FILE"
  rm -f "$tmp"
}

process_one() {
  local id="$1" url="$2" source="$3" notes="$4"
  local started_at completed_at report_num date log_file resolved_prompt score exit_code

  started_at=$(date -u +%Y-%m-%dT%H:%M:%SZ)
  date=$(date +%Y-%m-%d)
  report_num=$(next_report_num)
  log_file="$LOGS_DIR/${report_num}-${id}.log"
  resolved_prompt="$SCRIPT_DIR/.resolved-prompt-${id}.md"

  sed \
    -e "s|{{URL}}|${url}|g" \
    -e "s|{{REPORT_NUM}}|${report_num}|g" \
    -e "s|{{DATE}}|${date}|g" \
    -e "s|{{ID}}|${id}|g" \
    "$PROMPT_FILE" > "$resolved_prompt"

  set_state "$id" "$url" "processing" "$started_at" "-" "$report_num" "-" "-" "0"

  if [[ "$DRY_RUN" == "true" ]]; then
    echo "Would process #$id -> $url"
    rm -f "$resolved_prompt"
    return 0
  fi

  exit_code=0
  node "$WORKER_SCRIPT" \
    --system-file "$resolved_prompt" \
    --prompt "Evaluate this funding opportunity URL: $url. Source: $source. Notes: $notes." \
    > "$log_file" 2>&1 || exit_code=$?

  completed_at=$(date -u +%Y-%m-%dT%H:%M:%SZ)
  score=$(grep -Eo '"score"[[:space:]]*:[[:space:]]*[0-9.]+' "$log_file" | head -1 | grep -Eo '[0-9.]+' || true)
  score="${score:--}"

  if [[ $exit_code -eq 0 ]]; then
    set_state "$id" "$url" "completed" "$started_at" "$completed_at" "$report_num" "$score" "-" "0"
    echo "Completed #$id (report $report_num, score ${score})"
  else
    set_state "$id" "$url" "failed" "$started_at" "$completed_at" "$report_num" "-" "worker failed" "1"
    echo "Failed #$id"
  fi

  rm -f "$resolved_prompt"
}

main() {
  check_prereqs
  init_state

  local total
  total=$(tail -n +2 "$INPUT_FILE" | grep -c '[^[:space:]]' || true)
  echo "grant-ops batch runner"
  echo "Items: $total | Parallel: $PARALLEL"

  while IFS=$'\t' read -r id url source notes; do
    [[ "$id" == "id" || -z "$id" ]] && continue
    process_one "$id" "$url" "$source" "$notes"
  done < "$INPUT_FILE"
}

main "$@"
