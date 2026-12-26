#!/usr/bin/env python3
"""Switch only the homepage theme; preserve current modules and URLs."""
import argparse
import json
import re
from pathlib import Path

root = Path(__file__).resolve().parent.parent
parser = argparse.ArgumentParser()
parser.add_argument("theme", choices=["normal", "new-year-2027"])
args = parser.parse_args()
page = root / "index.html"
text = page.read_text()
theme = json.loads((root / "themes/new-year-2027.json").read_text())
text = text.replace(theme["css"] + "\n", "")
text = text.replace(theme["decorations"], "")
text = text.replace("\n" + theme["greeting"], "")
text = re.sub(r"(    <header>\n)\n+", r"\1", text)
if args.theme == "new-year-2027":
    text = text.replace("</head>", theme["css"] + "\n</head>")
    text = text.replace("    <header>\n", "    <header>\n" + theme["decorations"])
    anchor = '<div class="mission-line">We deliver what matters.</div>'
    if anchor not in text:
        raise SystemExit("Homepage header changed: review before applying theme.")
    text = text.replace(anchor, anchor + "\n" + theme["greeting"])
    text = text.replace("GRAMMER China Marketing", "JIFENG GRAMMER MARKETING")
else:
    text = text.replace("JIFENG GRAMMER MARKETING", "GRAMMER China Marketing")
page.write_text(text)
print("Applied:", args.theme)
