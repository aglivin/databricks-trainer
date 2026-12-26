#!/bin/zsh -li
cd "${0:A:h}"
[[ -f data/interview.db ]] || uv run kb build
uv run kb coach "${1:-mock}"
