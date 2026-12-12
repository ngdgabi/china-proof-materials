#!/usr/bin/env python3
"""Turn docs/{en,hu,zh}/GUIDE.md into HTML, DOCX, and PDF.

No network. Fonts are local files already installed on the machine that runs
this script. The committed exports/ and docs/html/ copies are what the site uses.
"""

from __future__ import annotations

import html
import re
from pathlib import Path

from docx import Document
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor
from weasyprint import HTML

ROOT = Path(__file__).resolve().parents[1]
LANGS = ("en", "hu", "zh")
HTML_LANG = {"en": "en", "hu": "hu", "zh": "zh-Hans"}
TITLES = {
    "en": "Preparing materials for use in mainland China",
    "hu": "Anyagok előkészítése szárazföldi kínai használatra",
    "zh": "面向中国大陆使用的材料准备",
}

REGULAR = Path("/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf")
BOLD = Path("/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf")
CJK = Path("/usr/share/fonts/truetype/droid/DroidSansFallbackFull.ttf")
MONO_CANDIDATES = [
    Path("/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"),
    Path("/usr/share/fonts/truetype/noto/NotoSansMono-Regular.ttf"),
    Path("/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf"),
]


def mono_font() -> Path:
    for path in MONO_CANDIDATES:
        if path.exists():
            return path
    raise SystemExit("No monospace font found for the diagram")


def parse_blocks(text: str) -> list[dict]:
    lines = text.splitlines()
    blocks: list[dict] = []
    i = 0
    while i < len(lines):
        line = lines[i]
        if not line.strip():
            i += 1
            continue
        if line.startswith("```"):
            buf = []
            i += 1
            while i < len(lines) and not lines[i].startswith("```"):
                buf.append(lines[i])
                i += 1
            i += 1
            blocks.append({"type": "code", "text": "\n".join(buf)})
            continue
        if line.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                rows.append(lines[i])
                i += 1
            blocks.append({"type": "table", "rows": parse_table(rows)})
            continue
        match = re.match(r"^(#{1,3})\s+(.*)$", line)
        if match:
            blocks.append({"type": "heading", "level": len(match.group(1)), "text": match.group(2)})
            i += 1
            continue
        buf = [line]
        i += 1
        while i < len(lines) and lines[i].strip() and not lines[i].startswith(("#", "|", "```")):
            buf.append(lines[i])
            i += 1
        blocks.append({"type": "paragraph", "text": " ".join(part.strip() for part in buf)})
    return blocks


def parse_table(rows: list[str]) -> list[list[str]]:
    parsed = []
    for row in rows:
        cells = [cell.strip() for cell in row.strip().strip("|").split("|")]
        if cells and all(re.fullmatch(r":?-{3,}:?", cell) for cell in cells):
            continue
        parsed.append(cells)
    return parsed


def inline_tokens(text: str) -> list[tuple]:
    tokens: list[tuple] = []
    pattern = re.compile(
        r"(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))"
    )
    pos = 0
    for match in pattern.finditer(text):
        if match.start() > pos:
            tokens.append(("text", text[pos:match.start()]))
        chunk = match.group(0)
        if chunk.startswith("**"):
            tokens.append(("bold", chunk[2:-2]))
        elif chunk.startswith("`"):
            tokens.append(("code", chunk[1:-1]))
        else:
            label, url = chunk[1:-1].split("](", 1)
            tokens.append(("link", label, url))
        pos = match.end()
    if pos < len(text):
        tokens.append(("text", text[pos:]))
    return tokens


def tokens_to_html(text: str) -> str:
    parts = []
    for token in inline_tokens(text):
        if token[0] == "text":
            parts.append(html.escape(token[1]))
        elif token[0] == "bold":
            parts.append(f"<strong>{html.escape(token[1])}</strong>")
        elif token[0] == "code":
            parts.append(f"<code>{html.escape(token[1])}</code>")
        else:
            parts.append(
                f'<a href="{html.escape(token[2], quote=True)}">{html.escape(token[1])}</a>'
            )
    return "".join(parts)


def blocks_to_html(blocks: list[dict], lang: str) -> str:
    body = []
    for block in blocks:
        if block["type"] == "heading":
            level = block["level"]
            body.append(f"<h{level}>{tokens_to_html(block['text'])}</h{level}>")
        elif block["type"] == "paragraph":
            body.append(f"<p>{tokens_to_html(block['text'])}</p>")
        elif block["type"] == "code":
            body.append(f"<pre>{html.escape(block['text'])}</pre>")
        elif block["type"] == "table":
            rows = block["rows"]
            if not rows:
                continue
            head = "".join(f"<th>{tokens_to_html(cell)}</th>" for cell in rows[0])
            rest = []
            for row in rows[1:]:
                rest.append("<tr>" + "".join(f"<td>{tokens_to_html(cell)}</td>" for cell in row) + "</tr>")
            body.append(f"<table><thead><tr>{head}</tr></thead><tbody>{''.join(rest)}</tbody></table>")
    nav = " · ".join(
        f'<a href="../{code}/index.html">{code.upper()}</a>' for code in LANGS if code != lang
    )
    mono = mono_font().as_uri()
    css = f"""
    @font-face {{ font-family: Guide; src: url("{REGULAR.as_uri()}"); font-weight: 400; }}
    @font-face {{ font-family: Guide; src: url("{BOLD.as_uri()}"); font-weight: 700; }}
    @font-face {{ font-family: GuideCJK; src: url("{CJK.as_uri()}"); }}
    @font-face {{ font-family: GuideMono; src: url("{mono}"); }}
    body {{ font-family: Guide, GuideCJK, sans-serif; color: #1c1915; line-height: 1.55; margin: 0; }}
    main {{ width: min(860px, calc(100% - 2.4rem)); margin: 1.2rem auto 3rem; }}
    h1 {{ font-size: 1.7rem; line-height: 1.25; }}
    h2 {{ font-size: 1.25rem; margin-top: 1.6rem; border-top: 1px solid #e3d9c8; padding-top: 0.8rem; }}
    h3 {{ font-size: 1.05rem; }}
    a {{ color: #1f4d3a; }}
    pre {{ font-family: GuideMono, monospace; font-size: 0.78rem; white-space: pre; background: #f6f3ec; padding: 0.8rem; overflow-x: auto; }}
    code {{ font-family: GuideMono, monospace; font-size: 0.9em; }}
    table {{ border-collapse: collapse; width: 100%; margin: 0.8rem 0 1.2rem; font-size: 0.92rem; }}
    th, td {{ border: 1px solid #e3d9c8; padding: 0.35rem 0.45rem; vertical-align: top; text-align: left; }}
    th {{ background: #f6f3ec; }}
    nav {{ font-family: Guide, GuideCJK, sans-serif; font-size: 0.9rem; color: #5c564c; }}
    @page {{ size: A4; margin: 16mm 14mm 18mm; }}
    """
    return f"""<!DOCTYPE html>
<html lang="{HTML_LANG[lang]}">
<head>
<meta charset="utf-8">
<title>{html.escape(TITLES[lang])}</title>
<style>{css}</style>
</head>
<body>
<main>
<nav>{nav}</nav>
{''.join(body)}
</main>
</body>
</html>
"""


def set_run_font(run, bold=False, mono=False):
    run.bold = bold
    run.font.size = Pt(10 if mono else 11)
    run.font.color.rgb = RGBColor(0x1C, 0x19, 0x15)
    name = "DejaVu Sans Mono" if mono else "Noto Sans"
    run.font.name = name
    r = run._element
    rpr = r.get_or_add_rPr()
    rfonts = rpr.find(qn("w:rFonts"))
    if rfonts is None:
        rfonts = r.makeelement(qn("w:rFonts"), {})
        rpr.append(rfonts)
    rfonts.set(qn("w:ascii"), name)
    rfonts.set(qn("w:hAnsi"), name)
    rfonts.set(qn("w:eastAsia"), "Droid Sans Fallback")
    rfonts.set(qn("w:cs"), name)


def add_tokens(paragraph, text: str):
    for token in inline_tokens(text):
        if token[0] == "text":
            run = paragraph.add_run(token[1])
            set_run_font(run)
        elif token[0] == "bold":
            run = paragraph.add_run(token[1])
            set_run_font(run, bold=True)
        elif token[0] == "code":
            run = paragraph.add_run(token[1])
            set_run_font(run, mono=True)
        else:
            run = paragraph.add_run(token[1])
            set_run_font(run)
            run.font.color.rgb = RGBColor(0x1F, 0x4D, 0x3A)
            run2 = paragraph.add_run(f" ({token[2]})")
            set_run_font(run2)


def blocks_to_docx(blocks: list[dict], dest: Path):
    document = Document()
    section = document.sections[0]
    section.top_margin = Cm(1.6)
    section.bottom_margin = Cm(1.6)
    section.left_margin = Cm(1.6)
    section.right_margin = Cm(1.6)
    normal = document.styles["Normal"]
    normal.font.name = "Noto Sans"
    normal.font.size = Pt(11)
    for block in blocks:
        if block["type"] == "heading":
            paragraph = document.add_heading("", level=min(block["level"], 3))
            run = paragraph.add_run(re.sub(r"\*\*([^*]+)\*\*", r"\1", block["text"]))
            set_run_font(run, bold=True)
            run.font.size = Pt({1: 18, 2: 14, 3: 12}[block["level"]])
        elif block["type"] == "paragraph":
            paragraph = document.add_paragraph()
            paragraph.paragraph_format.space_after = Pt(8)
            add_tokens(paragraph, block["text"])
        elif block["type"] == "code":
            for line in block["text"].splitlines() or [""]:
                paragraph = document.add_paragraph()
                paragraph.paragraph_format.space_after = Pt(0)
                paragraph.paragraph_format.space_before = Pt(0)
                run = paragraph.add_run(line if line else " ")
                set_run_font(run, mono=True)
                run.font.size = Pt(8)
        elif block["type"] == "table":
            rows = block["rows"]
            if not rows:
                continue
            width = max(len(row) for row in rows)
            table = document.add_table(rows=len(rows), cols=width)
            table.style = "Table Grid"
            for r_index, row in enumerate(rows):
                for c_index in range(width):
                    cell = table.cell(r_index, c_index)
                    cell.text = ""
                    paragraph = cell.paragraphs[0]
                    value = row[c_index] if c_index < len(row) else ""
                    add_tokens(paragraph, value)
                    for run in paragraph.runs:
                        run.font.size = Pt(8)
            document.add_paragraph()
    dest.parent.mkdir(parents=True, exist_ok=True)
    document.save(dest)


def export_lang(lang: str):
    source = ROOT / "docs" / lang / "GUIDE.md"
    blocks = parse_blocks(source.read_text(encoding="utf-8"))
    page = blocks_to_html(blocks, lang)
    html_path = ROOT / "docs" / "html" / lang / "index.html"
    html_path.parent.mkdir(parents=True, exist_ok=True)
    html_path.write_text(page, encoding="utf-8")
    docx_path = ROOT / "exports" / lang / "GUIDE.docx"
    blocks_to_docx(blocks, docx_path)
    pdf_path = ROOT / "exports" / lang / "GUIDE.pdf"
    pdf_path.parent.mkdir(parents=True, exist_ok=True)
    HTML(string=page, base_url=str(html_path.parent)).write_pdf(pdf_path)
    print(f"{lang}: html {html_path.stat().st_size} docx {docx_path.stat().st_size} pdf {pdf_path.stat().st_size}")


def main():
    for lang in LANGS:
        export_lang(lang)


if __name__ == "__main__":
    main()
