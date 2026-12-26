#!/bin/zsh
cd "${0:A:h}"
(sleep 1; open "http://127.0.0.1:8123/") &
exec python3 tools/serve.py 8123
