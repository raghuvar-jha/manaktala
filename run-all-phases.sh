#!/usr/bin/env bash
# Runs every phase of docs/PROMPTS.md, each in a FRESH Claude Code session.
# Usage (from the project folder):  bash run-all-phases.sh
# Stops at the first phase that fails, so you can fix it and run the script again.
# Phases already ticked in docs/PLAN.md are skipped by Claude.

set -u
mkdir -p logs

PHASES=(
  "Setup|P0, P1, P2, P3, P4"
  "Data|P5"
  "Home page|P6, P6b, P7, P8, P9"
  "Appointments|P10"
  "Inner pages|P11, P12, P13"
  "Admin|P14, P15"
  "QA|P16"
)

for entry in "${PHASES[@]}"; do
  NAME="${entry%%|*}"
  PROMPTS="${entry##*|}"
  LOG="logs/$(echo "$NAME" | tr ' ' '-' | tr 'A-Z' 'a-z').log"

  echo ""
  echo "=============================================="
  echo " Phase: $NAME ($PROMPTS)  ->  $LOG"
  echo "=============================================="

  claude -p "Read CLAUDE.md and docs/PROMPTS.md. Do every prompt in the \"$NAME\" section ($PROMPTS) in order, without waiting for me.
Skip any prompt whose boxes are already ticked in docs/PLAN.md.
After each prompt: run npm run build, npm run lint and npm run typecheck, fix all errors, tick its boxes in docs/PLAN.md, and make a git commit named after the prompt (for example \"P6: hero\").
If content, a photo or a decision is missing, follow CLAUDE.md (hide it or add TODO(content)) and keep going.
If you are truly blocked (a build you can't fix after 3 tries, a missing environment variable, a failed install), stop and write BLOCKED: followed by the reason as the last line of your answer.
Otherwise end with a short summary of this phase and the line PHASE DONE." \
    --permission-mode acceptEdits \
    --allowedTools "Bash(npm *)" "Bash(npx *)" "Bash(git *)" "Bash(node *)" "Bash(ls *)" "Bash(mkdir *)" \
    2>&1 | tee "$LOG"

  if grep -q "BLOCKED:" "$LOG" || ! grep -q "PHASE DONE" "$LOG"; then
    echo ""
    echo "Stopped at phase: $NAME. Read $LOG, fix the problem, then run this script again."
    exit 1
  fi
done

echo ""
echo "All phases finished. Check the site with: npm run dev"
