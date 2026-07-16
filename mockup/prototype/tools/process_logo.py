#!/usr/bin/env python3
"""Deterministic alpha cleanup for the approved Surfacely mark (TASK-006, Phase 3).

The approved source logo (public/brand/surfacely-mark-source.png) is a flat RGB
export in which the intended transparency is baked in as a neutral, high-brightness
preview background (RGB ~= 244-254, R~=G~=B). This tool converts ONLY that neutral
bright background into an alpha channel. It never repaints, reshapes, recolors or
otherwise fabricates logo pixels.

Why this is reliable (verified before writing):
  * A connected-component scan of "neutral & bright" pixels (max-min channel <= 12
    and min channel >= 228) yields EXACTLY two regions: the outer border-connected
    background and the single open hole in the middle of the loop
    (bbox 484,587 -> 784,825). Both are genuine background and should be transparent.
  * The logo body has no neutral+bright pixels: every bright area is saturated colour
    (orange/pink/purple/blue) and the graphite is dark. So a neutral+bright key
    cannot punch holes in the mark.

Deterministic per-pixel rule (no randomness, no external state):
  sat = max(r,g,b) - min(r,g,b); mn = min(r,g,b)
    sat >  SAT_MAX      -> opaque   (saturated colour = logo)
    mn  >= BG_CUTOFF    -> transparent (solid neutral background / hole)
    mn  <= EDGE_LOW     -> opaque   (dark graphite / logo)
    otherwise           -> linear feather across the neutral anti-alias band

Usage (requires Pillow; run inside the throwaway build venv):
    python tools/process_logo.py

Outputs (source is left untouched):
    public/brand/surfacely-mark.png   full-resolution transparent mark
    public/brand/favicon.png          48x48 transparent favicon
"""
from __future__ import annotations

import hashlib
import pathlib
import sys

try:
    from PIL import Image
except ModuleNotFoundError:  # pragma: no cover - tooling guard
    sys.exit("Pillow is required. Install it in an isolated build venv first.")

BRAND = pathlib.Path(__file__).resolve().parent.parent / "public" / "brand"
SOURCE = BRAND / "surfacely-mark-source.png"
FINAL = BRAND / "surfacely-mark.png"
FAVICON = BRAND / "favicon.png"

# Expected source fingerprint (guards against processing the wrong/altered file).
EXPECTED_SHA256 = "8564fdb72039aa47e1fb52507a6920755ebced9687ed2d9c639063f54763e414"

SAT_MAX = 30      # above this the pixel is coloured logo -> keep opaque
BG_CUTOFF = 238   # neutral pixels this bright are background -> fully transparent
EDGE_LOW = 205    # neutral pixels this dark are logo -> fully opaque


def sha256(path: pathlib.Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def alpha_for(r: int, g: int, b: int) -> int:
    mn = min(r, g, b)
    if (max(r, g, b) - mn) > SAT_MAX:
        return 255
    if mn >= BG_CUTOFF:
        return 0
    if mn <= EDGE_LOW:
        return 255
    return round(255 * (BG_CUTOFF - mn) / (BG_CUTOFF - EDGE_LOW))


def main() -> None:
    digest = sha256(SOURCE)
    if digest != EXPECTED_SHA256:
        sys.exit(
            "Source checksum mismatch; refusing to process.\n"
            f"  expected {EXPECTED_SHA256}\n  found    {digest}"
        )

    src = Image.open(SOURCE).convert("RGB")
    w, h = src.size
    px = src.load()

    out = Image.new("RGBA", (w, h))
    op = out.load()
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            op[x, y] = (r, g, b, alpha_for(r, g, b))

    out.save(FINAL)
    out.resize((48, 48), Image.LANCZOS).save(FAVICON)

    # Verification summary printed for the phase evidence log.
    corners = [op[0, 0], op[w - 1, 0], op[0, h - 1], op[w - 1, h - 1]]
    transparent = sum(1 for y in range(h) for x in range(w) if op[x, y][3] == 0)
    print(f"source_sha256   {digest}")
    print(f"final_sha256    {sha256(FINAL)}")
    print(f"favicon_sha256  {sha256(FAVICON)}")
    print(f"size            {w}x{h}  mode={out.mode}")
    print(f"corner_alpha    {[c[3] for c in corners]} (expect all 0)")
    print(f"transparent_px  {transparent} ({100 * transparent / (w * h):.1f}%)")


if __name__ == "__main__":
    main()
