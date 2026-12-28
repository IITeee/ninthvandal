#!/usr/bin/env python3
"""Decode base64-encoded binary assets (stored as *.b64 because they were pushed as text) back to their original files."""
import base64
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

decoded = 0
for b64_path in sorted(ROOT.rglob("*.b64")):
    if "node_modules" in b64_path.parts:
        continue
    target_path = b64_path.with_suffix("")
    raw = base64.b64decode(b64_path.read_text(encoding="ascii"))
    target_path.write_bytes(raw)
    b64_path.unlink()
    decoded += 1
    print(f"Decoded {b64_path.relative_to(ROOT)} -> {target_path.relative_to(ROOT)} ({len(raw)} bytes)")

print(f"Total decoded: {decoded}")
