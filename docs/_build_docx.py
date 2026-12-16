"""Build combined Word doc from markdown specs. Run: python docs/_build_docx.py"""
from __future__ import annotations

import re
from pathlib import Path

from docx import Document
from docx.shared import Pt

DOCS = Path(__file__).resolve().parent
FILES = [
    "INDEX.md",
    "TAILORIX-FEATURE-SPEC.md",
    "GAP-ANALYSIS.md",
    "REBUILD-ROADMAP.md",
]


def strip_md(text: str) -> str:
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    text = re.sub(r"\*\*([^*]+)\*\*", r"\1", text)
    text = re.sub(r"`([^`]+)`", r"\1", text)
    return text


def add_md(doc: Document, path: Path) -> None:
    lines = path.read_text(encoding="utf-8").splitlines()
    i = 0
    in_code = False
    code_buf: list[str] = []
    table_buf: list[str] = []

    def flush_table() -> None:
        nonlocal table_buf
        if not table_buf:
            return
        rows: list[list[str]] = []
        for row in table_buf:
            if re.match(r"^\|?\s*-+", row):
                continue
            cells = [c.strip() for c in row.strip().strip("|").split("|")]
            if cells:
                rows.append(cells)
        table_buf = []
        if not rows:
            return
        cols = max(len(r) for r in rows)
        t = doc.add_table(rows=len(rows), cols=cols)
        t.style = "Table Grid"
        for ri, row in enumerate(rows):
            for ci in range(cols):
                t.rows[ri].cells[ci].text = row[ci] if ci < len(row) else ""
        doc.add_paragraph("")

    fence = "```"

    while i < len(lines):
        line = lines[i]
        if line.strip().startswith(fence):
            if in_code:
                doc.add_paragraph("\n".join(code_buf))
                code_buf = []
                in_code = False
            else:
                flush_table()
                in_code = True
            i += 1
            continue
        if in_code:
            code_buf.append(line)
            i += 1
            continue
        if line.strip().startswith("|"):
            table_buf.append(line)
            i += 1
            continue
        flush_table()

        if line.startswith("# "):
            doc.add_heading(line[2:].strip(), level=1)
        elif line.startswith("## "):
            doc.add_heading(line[3:].strip(), level=2)
        elif line.startswith("### "):
            doc.add_heading(line[4:].strip(), level=3)
        elif line.startswith("#### "):
            doc.add_heading(line[5:].strip(), level=4)
        elif line.strip() == "---":
            doc.add_paragraph("-" * 40)
        elif line.startswith("> "):
            para = doc.add_paragraph(strip_md(line[2:].strip()))
            para.italic = True
        elif re.match(r"^- \[[ xX]\] ", line):
            doc.add_paragraph(strip_md(line[2:].strip()), style="List Bullet")
        elif line.startswith("- "):
            doc.add_paragraph(strip_md(line[2:]), style="List Bullet")
        elif re.match(r"^\d+\. ", line):
            doc.add_paragraph(strip_md(line), style="List Number")
        elif line.strip():
            doc.add_paragraph(strip_md(line))
        i += 1
    flush_table()


def main() -> None:
    doc = Document()
    style = doc.styles["Normal"]
    style.font.name = "Calibri"
    style.font.size = Pt(11)

    doc.add_heading("Tailorix to do-some Documentation", 0)
    intro = doc.add_paragraph()
    run = intro.add_run(
        "Asif Ladies Tailors (do-some) — feature blueprint and rebuild plan "
        "based on Tailorix reference audit (2026-11-16). Independent of Technomide."
    )
    run.italic = True

    for name in FILES:
        doc.add_page_break()
        add_md(doc, DOCS / name)

    out = DOCS / "Tailorix-to-do-some-Documentation.docx"
    doc.save(out)
    print(f"Wrote {out} ({out.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
