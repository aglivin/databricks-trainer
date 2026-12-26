import importlib.util
import json
import re
import xml.etree.ElementTree as ET
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
DIAGRAMS = ROOT / "docs" / "diagrams"
STYLE = json.loads((DIAGRAMS / "style.json").read_text(encoding="utf-8"))
SPECS = sorted((DIAGRAMS / "specs").glob("*.json"))
PAGES = [ROOT / "README.md", *sorted((ROOT / "docs").glob("*.md"))]
SVG = "{http://www.w3.org/2000/svg}"
LINK = re.compile(r"\]\(([^)\s]+)\)|\b(?:src|href|srcset)=\"([^\"]+)\"")
FENCE = re.compile(r"^```.*?^```", re.MULTILINE | re.DOTALL)
PERSONAL = re.compile(r"/Users/|/home/|[\w.+-]+@[\w-]+\.[a-z]{2,}", re.IGNORECASE)

loader = importlib.util.spec_from_file_location("diagram_build", DIAGRAMS / "build.py")
build = importlib.util.module_from_spec(loader)
loader.loader.exec_module(build)


def name_of(path):
    return path.stem


def load(path):
    return json.loads(path.read_text(encoding="utf-8"))


def fitted(spec):
    return [build.fit_node(node, STYLE) for node in spec["nodes"]]


def links(page):
    text = FENCE.sub("", page.read_text(encoding="utf-8"))
    return [first or second for first, second in LINK.findall(text)]


def slug(heading):
    kept = re.sub(r"[^\w\- ]", "", heading.replace("`", "").strip().lower())
    return kept.replace(" ", "-")


def anchors(page):
    text = FENCE.sub("", page.read_text(encoding="utf-8"))
    return {slug(title) for title in re.findall(r"^#+ (.+)$", text, re.MULTILINE)}


def repo_target(href):
    kind, _, path = href.split("/", 2)
    return kind, ROOT / path


@pytest.mark.parametrize("page", PAGES, ids=name_of)
def test_links_exist(page):
    broken = []
    for link in links(page):
        if link.startswith(("http://", "https://")):
            continue
        path, _, anchor = link.split("?")[0].partition("#")
        target = (page.parent / path).resolve() if path else page
        if not target.exists() or (anchor and target.suffix == ".md" and anchor not in anchors(target)):
            broken.append(link)
    assert not broken


@pytest.mark.parametrize("page", PAGES, ids=name_of)
def test_page_has_no_placeholder_or_personal_data(page):
    text = page.read_text(encoding="utf-8")
    assert "{{" not in text
    assert not PERSONAL.findall(text)


@pytest.mark.parametrize("path", SPECS, ids=name_of)
def test_svg_is_current_and_parses(path):
    svg = (DIAGRAMS / f"{path.stem}.svg").read_text(encoding="utf-8")
    assert svg == build.build(load(path), STYLE)
    assert ET.fromstring(svg).tag == f"{SVG}svg"


@pytest.mark.parametrize("path", SPECS, ids=name_of)
def test_boxes_link_to_repo(path):
    missing = []
    for node in load(path)["nodes"]:
        kind, target = repo_target(node["href"])
        if not (target.is_dir() if kind == "tree" else target.is_file()):
            missing.append(node["href"])
    assert not missing


@pytest.mark.parametrize("path", SPECS, ids=name_of)
def test_text_fits_boxes(path):
    for original, node in zip(load(path)["nodes"], fitted(load(path)), strict=True):
        assert node["w"] == original["w"], node["id"]


@pytest.mark.parametrize("path", SPECS, ids=name_of)
def test_boxes_stay_apart_and_inside(path):
    spec = load(path)
    nodes = spec["nodes"]
    for index, a in enumerate(nodes):
        assert a["x"] + a["w"] <= spec["width"] and a["y"] + a["h"] <= spec["height"], a["id"]
        for b in nodes[index + 1 :]:
            apart_x = a["x"] + a["w"] <= b["x"] or b["x"] + b["w"] <= a["x"]
            apart_y = a["y"] + a["h"] <= b["y"] or b["y"] + b["h"] <= a["y"]
            assert apart_x or apart_y, (a["id"], b["id"])


@pytest.mark.parametrize("path", SPECS, ids=name_of)
def test_edges_join_known_boxes(path):
    spec = load(path)
    ids = [node["id"] for node in spec["nodes"]]
    assert len(ids) == len(set(ids))
    assert all(edge["from"] in ids and edge["to"] in ids for edge in spec["edges"])
