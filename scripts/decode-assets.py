#!/usr/bin/env python3
"""Restore binary assets that were committed as base64 text (*.b64), or split into *.b64.partNN chunks."""
import base64
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def skip(p: Path) -> bool:
    return "node_modules" in p.parts


# Reassemble split base64 files first.
groups: dict[Path, list[Path]] = {}
for part in sorted(ROOT.rglob("*.b64.part*")):
    if skip(part):
        continue
    base = part.with_name(part.name.split(".part")[0])
    groups.setdefault(base, []).append(part)
for base, parts in groups.items():
    with base.open("w", encoding="ascii") as out:
        for part in sorted(parts):
            out.write(part.read_text(encoding="ascii"))
            part.unlink()
    print(f"Joined {len(parts)} parts -> {base.relative_to(ROOT)}")

decoded = 0
for b64_path in sorted(ROOT.rglob("*.b64")):
    if skip(b64_path):
        continue
    target_path = b64_path.with_suffix("")
    raw = base64.b64decode(b64_path.read_text(encoding="ascii"))
    target_path.write_bytes(raw)
    b64_path.unlink()
    decoded += 1
    print(f"Decoded {b64_path.relative_to(ROOT)} -> {target_path.relative_to(ROOT)} ({len(raw)} bytes)")

print(f"Total decoded: {decoded}")
