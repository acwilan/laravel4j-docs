#!/usr/bin/env python3
"""Audit the Laravel4j documentation coverage against the parity map.

Verifies that every guide path recorded in the parity map resolves to a
published guide, and that every guide identifies the framework revision pinned
in framework-commit.txt. Exits nonzero when a destination or preview pin is
missing.
"""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PARITY_MAP = ROOT / "editorial" / "parity-map.md"
DOCS_DIR = ROOT / "docs"
PIN_FILE = ROOT / "framework-commit.txt"

SHA_RE = re.compile(r"^[0-9a-f]{40}$")
PATH_RE = re.compile(r"`(/[a-z0-9-]+/)`")
SLUG_RE = re.compile(r"^slug:\s*(\S+)\s*$", re.MULTILINE)


def normalize(path):
    return path.strip("/")


def main():
    errors = []

    try:
        pin = PIN_FILE.read_text().strip()
    except FileNotFoundError:
        pin = ""
        errors.append("framework-commit.txt is missing")
    if pin and not SHA_RE.match(pin):
        errors.append(
            f"framework-commit.txt must contain a full lowercase commit SHA, got {pin!r}"
        )

    parity = PARITY_MAP.read_text()
    paths = {normalize(path) for path in PATH_RE.findall(parity)}
    if not paths:
        errors.append("no guide paths found in editorial/parity-map.md")

    guides = sorted(DOCS_DIR.glob("*.md"))
    if not guides:
        errors.append("no guides found in docs/")

    slugs = set()
    for guide in guides:
        text = guide.read_text()
        match = SLUG_RE.search(text)
        slug = normalize(match.group(1)) if match else normalize(guide.stem)
        slugs.add(slug)

        if "framework commit" not in text:
            errors.append(f"{guide.name}: missing the 'framework commit' preview label")
        if pin and pin not in text:
            errors.append(f"{guide.name}: does not identify the pinned revision {pin}")

    for path in sorted(paths):
        if path not in slugs:
            errors.append(f"parity map path '/{path}/' has no matching guide in docs/")

    if errors:
        print("Coverage audit failed:", file=sys.stderr)
        for error in errors:
            print(f"  - {error}", file=sys.stderr)
        return 1

    print(
        f"Coverage audit passed: {len(paths)} parity paths resolve to "
        f"{len(slugs)} guides, all pinned to {pin}."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())