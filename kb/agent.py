import json
import os
import subprocess

from kb.config import ROOT, db_path
from kb.server import READ_TOOLS, SERVER_NAME, WRITE_TOOLS
from kb.store import DatabaseMissing

SKILL = ROOT / ".claude" / "skills" / "interview-coach" / "SKILL.md"
MCP_CONFIG = ROOT / ".mcp.json"
LANGUAGE_NAMES = {"ru": "Russian", "en": "English", "de": "German"}
ONE_SHOT = "\n\nYou are in ask mode with a single reply. Do not ask a follow-up question."
ASK_MODEL = "sonnet"
ASK_TIMEOUT = 300


def allowed(tools: tuple[str, ...]) -> str:
    return ",".join(f"mcp__{SERVER_NAME}__{tool}" for tool in tools)


def server_config() -> str:
    server = json.loads(MCP_CONFIG.read_text(encoding="utf-8"))["mcpServers"][SERVER_NAME]
    return json.dumps({"mcpServers": {SERVER_NAME: server}})


def skill_rules() -> str:
    return SKILL.read_text(encoding="utf-8").split("---\n", 2)[2].replace("Arguments: $ARGUMENTS\n\n", "")


def ask_command(question: str, lang: str | None = None) -> list[str]:
    language = f"\nAnswer in {LANGUAGE_NAMES[lang]}." if lang else ""
    return [
        "claude",
        "--print",
        "--model",
        ASK_MODEL,
        "--system-prompt",
        skill_rules() + ONE_SHOT + language,
        "--mcp-config",
        server_config(),
        "--strict-mcp-config",
        "--setting-sources",
        "",
        "--tools",
        "",
        "--allowedTools",
        allowed(READ_TOOLS),
        "--permission-prompts",
        "none",
        "--no-session-persistence",
        "--",
        question,
    ]


def coach_command(mode: str) -> list[str]:
    return [
        "claude",
        "--mcp-config",
        server_config(),
        "--strict-mcp-config",
        "--allowedTools",
        allowed(READ_TOOLS + WRITE_TOOLS),
        "--",
        f"/interview-coach {mode}",
    ]


def require_database() -> None:
    if not db_path().exists():
        raise DatabaseMissing(db_path())


def ask(question: str, lang: str | None = None) -> int:
    require_database()
    command = ask_command(question, lang)
    return subprocess.run(command, cwd=ROOT, stdin=subprocess.DEVNULL, timeout=ASK_TIMEOUT).returncode


def coach(mode: str) -> None:
    require_database()
    os.chdir(ROOT)
    os.execvp("claude", coach_command(mode))
