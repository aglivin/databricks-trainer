#!/bin/zsh
set -e
root="${0:A:h:h}"
url="http://127.0.0.1:8123/"
is_trainer() { curl -s --max-time 2 "$url" | grep -q "Databricks Trainer" }
if ! is_trainer; then
  python="${TRAINER_PYTHON:-python3}"
  nohup "$python" "$root/tools/serve.py" 8123 >/dev/null 2>&1 &!
  for attempt in {1..40}; do
    is_trainer && break
    sleep 0.25
  done
fi
is_trainer || { echo "The trainer did not start. Port 8123 may be in use." >&2; exit 1 }
open "$url"
