#!/usr/bin/env python3
"""
Nondestructive Profile Photograph Optimizer for Likith Gowda Portfolio (v2).
Generates portrait-480.webp, portrait-800.webp, and portrait.jpg with EXIF/GPS stripped.

Usage:
  python3 scripts/prepare_photo.py /path/to/new-photo.jpg
"""
import sys
from pathlib import Path
from PIL import Image, ImageEnhance, ImageOps

OUTPUT_DIR = Path(__file__).resolve().parent.parent / "assets" / "images"


def process_portrait(source_path: Path) -> None:
    if not source_path.exists():
        print(f"Error: Source photograph not found: {source_path}")
        sys.exit(1)
    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    with Image.open(source_path) as img:
        img = ImageOps.exif_transpose(img).convert("RGB")
        for label, size, q in [("portrait-800.webp", (800, 1000), 84), ("portrait-480.webp", (480, 600), 82)]:
            cropped = ImageOps.fit(img, size, method=Image.Resampling.LANCZOS, centering=(0.5, 0.35))
            cropped = ImageEnhance.Sharpness(cropped).enhance(1.06)
            out = OUTPUT_DIR / label
            cropped.save(out, format="WEBP", quality=q, method=6)
            print(f"Created: {out} ({out.stat().st_size // 1024} KB)")
        jpg_img = ImageOps.fit(img, (800, 1000), method=Image.Resampling.LANCZOS, centering=(0.5, 0.35))
        jpg_img = ImageEnhance.Sharpness(jpg_img).enhance(1.06)
        jpg_out = OUTPUT_DIR / "portrait.jpg"
        jpg_img.save(jpg_out, format="JPEG", quality=85, optimize=True, progressive=True)
        print(f"Created: {jpg_out} ({jpg_out.stat().st_size // 1024} KB)")
        print("Original file untouched. EXIF/GPS metadata stripped.")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python3 scripts/prepare_photo.py /path/to/photo.jpg")
        sys.exit(1)
    process_portrait(Path(sys.argv[1]))
