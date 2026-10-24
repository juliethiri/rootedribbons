"""Export the approved 05C / T01 identity as outlined SVG and transparent PNG.

Requires Python fonttools and the project's installed Node dependencies (sharp).
Font files are used to draw outlines and are never copied into the project.
"""

import argparse
import html
import re
import subprocess
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "brand"
GREEN = "#203e35"
IVORY = "#faf8f1"
SYMBOL_VIEWBOX = "17 14 72 76"
SYMBOL = (
    '<path d="M51 49C54 62 45 73 35 81M49 65C53 71 59 77 66 81" '
    'fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round"/>'
    '<path d="M49 58C28 57 18 42 23 25Q23 23 26 23C44 22 58 34 57 48C56 54 53 58 49 58Z"/>'
    '<path d="M59 41C56 29 63 19 77 18Q81 18 82 22C84 36 74 44 62 43Q60 43 59 41Z"/>'
)
SMALL_SYMBOL = (
    '<path d="M50 48V65M50 64Q43 75 35 81M50 65Q57 76 66 81" '
    'fill="none" stroke="currentColor" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>'
    '<path d="M48 54C28 54 19 40 24 23C44 22 56 35 48 54Z"/>'
    '<path d="M59 41C56 27 66 17 81 19C85 35 74 45 59 41Z"/>'
)


def number(value):
    return f"{value:.3f}".rstrip("0").rstrip(".")


def outline(text, font, size):
    glyphs = font.getGlyphSet()
    cmap = font.getBestCmap()
    scale = size / font["head"].unitsPerEm
    path = SVGPathPen(glyphs)
    bounds = BoundsPen(glyphs)
    kerning = {}
    if "kern" in font:
        for table in font["kern"].kernTables:
            if table.version == 0:
                kerning.update(table.kernTable)
    x = 0
    previous = None
    for character in text:
        name = cmap[ord(character)]
        if previous:
            x += kerning.get((previous, name), 0) * scale
        transform = (scale, 0, 0, -scale, x, 0)
        glyphs[name].draw(TransformPen(path, transform))
        glyphs[name].draw(TransformPen(bounds, transform))
        x += font["hmtx"][name][0] * scale - size * 0.035
        previous = name
    commands = re.sub(r"-?\d+\.\d+", lambda match: number(float(match[0])), path.getCommands())
    return commands, bounds.bounds


def word(paths, bounds, x, y):
    return f'<path transform="translate({number(x - bounds[0])} {number(y - bounds[1])})" d="{paths}"/>'


def symbol(x, y, width, height, small=False):
    return (f'<svg x="{number(x)}" y="{number(y)}" width="{number(width)}" '
            f'height="{number(height)}" viewBox="{SYMBOL_VIEWBOX}">'
            f'{SMALL_SYMBOL if small else SYMBOL}</svg>')


def write_svg(filename, width, height, artwork, colour, title="Rooted Ribbons"):
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{number(width)}" height="{number(height)}" '
           f'viewBox="0 0 {number(width)} {number(height)}" role="img" aria-labelledby="title">'
           f'<title id="title">{html.escape(title)}</title>'
           f'<g fill="{colour}" color="{colour}">{artwork}</g></svg>\n')
    (OUTPUT / filename).write_text(svg)
    print(f"{filename}: {number(width)} × {number(height)}, outlined SVG")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--font-dir", type=Path, default=Path("/System/Library/Fonts/Supplemental"))
    args = parser.parse_args()
    bold = TTFont(args.font_dir / "Georgia Bold.ttf")
    italic = TTFont(args.font_dir / "Georgia Italic.ttf")
    OUTPUT.mkdir(parents=True, exist_ok=True)

    rooted, rb = outline("Rooted", bold, 128)
    ribbons, ib = outline("Ribbons", italic, 128)
    rh, ih = rb[3] - rb[1], ib[3] - ib[1]
    text_height = rh + 12 + ih
    mark_height = text_height * 1.08
    mark_width = mark_height * 72 / 76
    padding, gap = 28, 44
    canvas_height = mark_height + 2 * padding
    text_x = padding + mark_width + gap
    text_y = (canvas_height - text_height) / 2
    primary_width = text_x + max(rb[2] - rb[0], ib[2] - ib[0]) + padding
    primary = (symbol(padding, padding, mark_width, mark_height)
               + word(rooted, rb, text_x, text_y)
               + word(ribbons, ib, text_x, text_y + rh + 12))

    rooted_h, hb = outline("Rooted", bold, 104)
    ribbons_h, hi = outline("Ribbons", italic, 104)
    line_height = max(hb[3] - hb[1], hi[3] - hi[1])
    horizontal_height = line_height + 48
    mark_size = line_height * 1.04
    left = 24 + mark_size + 28
    baseline = 24 - min(hb[1], hi[1])
    horizontal = (symbol(24, (horizontal_height - mark_size) / 2, mark_size, mark_size)
                  + word(rooted_h, hb, left, baseline + hb[1])
                  + word(ribbons_h, hi, left + hb[2] - hb[0] + 20, baseline + hi[1]))
    horizontal_width = left + hb[2] - hb[0] + 20 + hi[2] - hi[0] + 24

    for name, colour in [("green", GREEN), ("ivory", IVORY)]:
        write_svg(f"rooted-ribbons-{name}.svg", primary_width, canvas_height, primary, colour)
        write_svg(f"rooted-ribbons-horizontal-{name}.svg", horizontal_width, horizontal_height, horizontal, colour)
        write_svg(f"rooted-ribbons-mark-{name}.svg", 512, 512, symbol(0, 0, 512, 512), colour)

    favicon = f'<rect width="512" height="512" rx="112" fill="{GREEN}"/>' + symbol(58, 58, 396, 396, small=True)
    write_svg("favicon.svg", 512, 512, favicon, IVORY, "Rooted Ribbons leaf symbol")

    # Sharp rasterizes the outlined SVG, so PNG and SVG share identical lettering.
    subprocess.run(["node", "--input-type=module", "-e", r'''
      import sharp from 'sharp';
      import { readdir } from 'node:fs/promises';
      const folder = 'public/brand';
      for (const file of (await readdir(folder)).filter(file => file.endsWith('.svg') && file !== 'favicon.svg')) {
        const width = file.includes('-mark-') ? 1024 : file.includes('-horizontal-') ? 3200 : 2400;
        const output = `${folder}/${file.replace('.svg', '.png')}`;
        await sharp(`${folder}/${file}`, { density: 300 }).resize({ width }).png().withMetadata({ density: 300 }).toFile(output);
        console.log(`${output}: ${width}px wide, transparent PNG, 300 ppi`);
      }
      for (const [file, size] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['avatar.png', 512]]) {
        await sharp(`${folder}/favicon.svg`, { density: 300 }).resize(size, size).png().toFile(`${folder}/${file}`);
        console.log(`${folder}/${file}: ${size} × ${size}`);
      }
    '''], cwd=ROOT, check=True)


if __name__ == "__main__":
    main()
