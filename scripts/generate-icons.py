"""Generate PWA PNG icons from the canonical SVG. Requires cairosvg."""
from pathlib import Path
import cairosvg
root = Path(__file__).resolve().parents[1]
for size in (192, 512):
    cairosvg.svg2png(url=str(root / "assets/logo.svg"), write_to=str(root / f"assets/icon-{size}.png"), output_width=size, output_height=size)
