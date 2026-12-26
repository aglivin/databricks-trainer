import json
import os
import subprocess
import sys

from kb.config import ROOT, db_path
from kb.server import READ_TOOLS, SERVER_NAME, WRITE_TOOLS
from kb.store import connect

SKILL = ROOT / ".claude" / "skills" / "interview-coach" / "SKILL.md"
MCP_CONFIG = ROOT / ".mcp.json"
LANGUAGE_NAMES = {"ru": "Russian", "en": "English", "de": "German"}
ONE_SHOT = "\n\nYou are in ask mode with a single reply. Do not ask a follow-up question."
ASK_MODEL = "sonnet"
ASK_TIMEOUT = 300


def server_config() -> str:
    server = json.loads(MCP_CONFIG.read_text(encoding="utf-8"))["mcpServers"][SERVER_NAME]
    return json.dumps({"mcpServers": {SERVER_NAME: server}})


def skill_rules() -> str:
    return SKILL.read_text(encoding="utf-8").split("---\n", 2)[2].replace("Arguments: $ARGUMENTS\n\n", "")


def isolation(tools: tuple[str, ...]) -> list[str]:
    return [
        "--mcp-config",
        server_config(),
        "--strict-mcp-config",
        "--setting-sources",
        "",
        "--tools",
        "",
        "--allowedTools",
        ",".join(f"mcp__{SERVER_NAME}__{tool}" for tool in tools),
    ]


def ask_command(question: str, lang: str | None = None) -> list[str]:
    language = f"\nAnswer in {LANGUAGE_NAMES[lang]}." if lang else ""
    return [
        "claude",
        "--print",
        "--model",
        ASK_MODEL,
        "--system-prompt",
        skill_rules() + ONE_SHOT + language,
        *isolation(READ_TOOLS),
        "--permission-prompts",
        "none",
        "--no-session-persistence",
        "--",
        question,
    ]


def coach_command(mode: str) -> list[str]:
    return [
        "claude",
        "--system-prompt",
        skill_rules(),
        *isolation(READ_TOOLS + WRITE_TOOLS),
        "--",
        mode,
    ]


def require_database() -> None:
    with connect(db_path()):
        pass


def ask(question: str, lang: str | None = None) -> int:
    require_database()
    command = ask_command(question, lang)
    try:
        return subprocess.run(command, cwd=ROOT, stdin=subprocess.DEVNULL, timeout=ASK_TIMEOUT).returncode
    except subprocess.TimeoutExpired:
        print(f"No answer after {ASK_TIMEOUT} seconds. Try again.", file=sys.stderr)
        return 1


def coach(mode: str) -> None:
    require_database()
    os.chdir(ROOT)
    os.execvp("claude", coach_command(mode))
