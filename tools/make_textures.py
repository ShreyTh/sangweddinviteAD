"""Generate the site's paper grain tile and watercolour washes (pure Pillow, no numpy).

    python3 tools/make_textures.py

Writes into src/assets/textures/. Re-run with a different SEED for new variations.
"""
import math
import random
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

SEED = 7
OUT = Path(__file__).resolve().parent.parent / "src" / "assets" / "textures"
TILE = 320


def wrap_blur(img, radius):
    """Blur a tile so it still repeats seamlessly: blur a 3x3 mosaic, keep the middle."""
    w, h = img.size
    big = Image.new(img.mode, (w * 3, h * 3))
    for x in range(3):
        for y in range(3):
            big.paste(img, (x * w, y * h))
    return big.filter(ImageFilter.GaussianBlur(radius)).crop((w, h, 2 * w, 2 * h))


def paper_tile():
    """Warm mottling plus fine fibres, as a transparent overlay for the ivory background."""
    # low-frequency mottle: coarse noise blurred into soft clouds
    coarse = Image.effect_noise((TILE // 8, TILE // 8), 60).resize((TILE, TILE), Image.BICUBIC)
    mottle = wrap_blur(coarse, 10)
    fine = wrap_blur(Image.effect_noise((TILE, TILE), 40), 0.6)
    shade = ImageChops.add(mottle.point(lambda v: max(0, v - 122) * 0.16),
                           fine.point(lambda v: max(0, v - 150) * 0.18))

    # fibres: thin curved strokes, drawn wrapped so they cross the tile edges cleanly
    fibres = Image.new("L", (TILE, TILE), 0)
    d = ImageDraw.Draw(fibres)
    for _ in range(40):
        x, y = random.uniform(0, TILE), random.uniform(0, TILE)
        ang, length = random.uniform(0, math.pi), random.uniform(10, 34)
        bend = random.uniform(-0.6, 0.6)
        pts = []
        for i in range(8):
            t = i / 7
            a = ang + bend * t
            pts.append((x + math.cos(a) * length * t, y + math.sin(a) * length * t))
        tone = random.randint(6, 13)
        for ox in (-TILE, 0, TILE):
            for oy in (-TILE, 0, TILE):
                d.line([(px + ox, py + oy) for px, py in pts], fill=tone, width=1)
    shade = ImageChops.add(shade, fibres.filter(ImageFilter.GaussianBlur(0.4)))

    tile = Image.new("RGBA", (TILE, TILE), (122, 84, 40, 0))
    tile.putalpha(shade)
    tile.save(OUT / "paper.webp", quality=82)


def blob_mask(size):
    """An irregular watercolour puddle: overlapping ellipses, softened."""
    m = Image.new("L", (size, size), 0)
    d = ImageDraw.Draw(m)
    c = size / 2
    for _ in range(14):
        r = random.uniform(size * 0.12, size * 0.26)
        a = random.uniform(0, 2 * math.pi)
        dist = random.uniform(0, size * 0.2)
        x, y = c + math.cos(a) * dist, c + math.sin(a) * dist
        rx, ry = r * random.uniform(0.7, 1.3), r * random.uniform(0.7, 1.3)
        d.ellipse((x - rx, y - ry, x + rx, y + ry), fill=255)
    return m


def wash(name, rgb, size=560):
    # a few overlapping wet layers, each with its own faint drying edge
    alpha = Image.new("L", (size, size), 0)
    for _ in range(3):
        mask = blob_mask(size)
        body = mask.filter(ImageFilter.GaussianBlur(size * 0.09))
        edge = ImageChops.subtract(mask.filter(ImageFilter.GaussianBlur(size * 0.01)),
                                   mask.filter(ImageFilter.GaussianBlur(size * 0.035)))
        alpha = ImageChops.add(alpha, ImageChops.add(body.point(lambda v: v * 0.22), edge.point(lambda v: v * 0.45)))
    # fade everything towards the outside so no hard silhouette remains
    fall = Image.new("L", (size, size), 0)
    ImageDraw.Draw(fall).ellipse((size * 0.18, size * 0.18, size * 0.82, size * 0.82), fill=255)
    fall = fall.filter(ImageFilter.GaussianBlur(size * 0.14))
    grain = Image.effect_noise((size, size), 60).filter(ImageFilter.GaussianBlur(1.4))
    alpha = ImageChops.multiply(ImageChops.multiply(alpha, fall), grain.point(lambda v: 140 + v * 0.45))
    img = Image.new("RGBA", (size, size), rgb + (0,))
    img.putalpha(alpha)
    img.save(OUT / f"wash-{name}.webp", quality=80)


if __name__ == "__main__":
    random.seed(SEED)
    OUT.mkdir(parents=True, exist_ok=True)
    paper_tile()
    wash("saffron", (238, 160, 84))
    wash("rose", (226, 146, 156))
    wash("gold", (222, 184, 104))
    print("wrote", sorted(p.name for p in OUT.iterdir()))
