import json
import subprocess

from kb.config import ROOT
from kb.models import Content, Document, Question, Section


def load_app() -> Content:
    exported = subprocess.run(
        ["node", str(ROOT / "tools" / "export_content.mjs")], capture_output=True, text=True, encoding="utf-8"
    )
    if exported.returncode:
        raise RuntimeError(f"tools/export_content.mjs failed:\n{exported.stderr}")
    raw = json.loads(exported.stdout)
    documents = [
        Document(**{**item, "links": tuple(item["links"]), "sections": tuple(Section(**s) for s in item["sections"])})
        for item in raw["documents"]
    ]
    questions = [Question(**{**item, "options": tuple(item["options"])}) for item in raw["questions"]]
    return Content(documents=documents, questions=questions)
