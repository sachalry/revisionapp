#!/usr/bin/env python3
"""Ajoute une carte de cours au portail (script.js).
Usage : python3 add_course.py
"""
import re
import sys
from pathlib import Path

SCRIPT = Path(__file__).parent / "script.js"


def ask(label, default=""):
    suffix = f" [{default}]" if default else ""
    val = input(f"{label}{suffix} : ").strip()
    return val or default


def main():
    print("=== Nouveau cours ===\n")
    title = ask("Titre du cours (ex: Mécanique du point)")
    subject = ask("Matière (ex: Physique — S1)")
    description = ask("Description courte")
    url = ask("URL de l'artefact (https://claude.ai/artifact/...)")
    icon = ask("Emoji icône", "📘")
    color = ask("Couleur accent (hex)", "#6fd4ff")
    stats_raw = ask("Stats, séparées par des virgules (ex: 6 chapitres, 30 questions)")
    stats = [s.strip() for s in stats_raw.split(",") if s.strip()]

    if not title or not url:
        print("Titre et URL sont obligatoires. Abandon.")
        sys.exit(1)

    entry = f"""  {{
    title: {title!r},
    subject: {subject!r},
    description: {description!r},
    url: {url!r},
    icon: {icon!r},
    color: {color!r},
    stats: {stats!r}
  }}"""
    # Python repr uses single quotes; convert to JS-friendly double quotes
    entry = entry.replace("'", '"')

    text = SCRIPT.read_text(encoding="utf-8")
    match = re.search(r"(const COURSES = \[)(.*?)(\n\];)", text, re.S)
    if not match:
        print("Impossible de trouver COURSES dans script.js")
        sys.exit(1)

    head, body, tail = match.groups()
    body = body.rstrip()
    if body.strip():
        new_body = body + ",\n" + entry
    else:
        new_body = "\n" + entry
    new_text = text[: match.start()] + head + new_body + tail + text[match.end() :]
    SCRIPT.write_text(new_text, encoding="utf-8")
    print(f"\n✅ Cours « {title} » ajouté à {SCRIPT}")


if __name__ == "__main__":
    main()
