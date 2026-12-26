import json
import subprocess
import sys
from itertools import pairwise

import pytest
from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

from kb import agent
from kb.agent import MCP_CONFIG, SKILL, ask_command, coach_command
from kb.server import READ_TOOLS, SERVER_NAME, WRITE_TOOLS


@pytest.fixture
def anyio_backend():
    return "asyncio"


@pytest.mark.anyio
async def test_round_trip_over_stdio(database):
    parameters = StdioServerParameters(command=sys.executable, args=["-m", "kb.server"], env={"KB_DB": str(database)})
    async with stdio_client(parameters) as (read, write), ClientSession(read, write) as session:
        await session.initialize()
        tools = {tool.name: tool for tool in (await session.list_tools()).tools}
        assert set(tools) == {*READ_TOOLS, *WRITE_TOOLS}
        assert {name for name, tool in tools.items() if tool.annotations.read_only_hint} == set(READ_TOOLS)

        async def call(name: str, **arguments) -> dict:
            result = await session.call_tool(name, arguments)
            assert not result.is_error, result.content
            return json.loads(result.content[0].text)

        asked = await call("get_question", lang="en", block="spark")
        assert asked["question_id"] == "interview/skew/en"
        await call("log_answer", question_id=asked["question_id"], rating="dont_know", note="hot key")
        assert (await call("progress"))["weak"][0]["note"] == "hot key"
        assert (await call("check_answer", question_id=asked["question_id"]))["trust"] == "verified"
        assert (await call("get_document", document_id="interview/vacuum/en"))["pages"] == 1
        assert (await session.call_tool("check_answer", {"question_id": "absent"})).is_error


def test_ask_can_only_read_this_base():
    command = ask_command("--help", "de")
    options = dict(pairwise(command))
    assert options["--tools"] == ""
    assert "--strict-mcp-config" in command
    assert "log_answer" not in options["--allowedTools"]
    assert command[-2:] == ["--", "--help"]
    assert "Answer in German." in options["--system-prompt"]
    assert "$ARGUMENTS" not in options["--system-prompt"]


def test_coach_is_limited_to_this_base_and_loads_the_skill():
    command = coach_command("mock")
    options = dict(pairwise(command))
    assert command[-2:] == ["--", "mock"]
    assert options["--tools"] == ""
    assert options["--setting-sources"] == ""
    assert "--strict-mcp-config" in command
    assert set(options["--allowedTools"].split(",")) == {
        f"mcp__{SERVER_NAME}__{tool}" for tool in (*READ_TOOLS, *WRITE_TOOLS)
    }
    assert "## mock" in options["--system-prompt"]
    assert SKILL.exists()
    assert list(json.loads(MCP_CONFIG.read_text())["mcpServers"]) == [SERVER_NAME]


def test_ask_timeout_is_a_short_message(monkeypatch, capsys, database):
    def expire(command, **options):
        raise subprocess.TimeoutExpired(command, options["timeout"])

    monkeypatch.setenv("KB_DB", str(database))
    monkeypatch.setattr(agent.subprocess, "run", expire)
    assert agent.ask("What is Delta?") == 1
    assert capsys.readouterr().err == f"No answer after {agent.ASK_TIMEOUT} seconds. Try again.\n"
