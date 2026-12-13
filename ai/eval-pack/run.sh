#!/usr/bin/env bash
# Runs each task through Claude Code in headless mode, N times, as separate agents.
# Usage: bash ai/eval-pack/run.sh [runs-per-task=3] [task-id ...]
# Other tools (Cursor, Copilot, v0…): run `node ai/eval-pack/prompt.mjs <task> <agent-name>` and paste the prompt.
set -euo pipefail
cd "$(dirname "$0")/../.."

N="${1:-3}"; shift || true
TASKS=("$@")
if [ ${#TASKS[@]} -eq 0 ]; then
  TASKS=($(node -e "console.log(require('./ai/eval-pack/tasks.json').tasks.map(t=>t.id).join(' '))"))
fi

for task in "${TASKS[@]}"; do
  for i in $(seq 1 "$N"); do
    agent="claude-$i"
    echo "▶ $task / $agent"
    node ai/eval-pack/prompt.mjs "$task" "$agent" \
      | claude -p --allowedTools "Read,Write,Glob" --disallowedTools "Bash,Edit" \
      > "ai/eval-pack/runs/.log-$agent-$task.txt" 2>&1 || echo "  (agent exited non-zero, see log)"
  done
done

node ai/eval-pack/check-runs.mjs
