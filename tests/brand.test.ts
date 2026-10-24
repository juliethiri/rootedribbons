import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import sharp from 'sharp';

test('brand SVGs are self-contained outlines and PNGs retain high-resolution transparency', async () => {
  for (const colour of ['green', 'ivory']) {
    for (const [layout, width] of [['', 2400], ['horizontal-', 3200], ['mark-', 1024]] as const) {
      const stem = `public/brand/rooted-ribbons-${layout}${colour}`;
      const svg = await readFile(`${stem}.svg`, 'utf8');
      assert.match(svg, /<path\b/);
      assert.doesNotMatch(svg, /<text\b|font-family|<image\b|href=/);
      const metadata = await sharp(`${stem}.png`).metadata();
      assert.equal(metadata.width, width);
      assert.equal(metadata.hasAlpha, true);
      assert.equal(metadata.density, 300);
    }
  }
  for (const [file, size] of [['favicon-32.png', 32], ['apple-touch-icon.png', 180], ['avatar.png', 512]] as const) {
    const metadata = await sharp(`public/brand/${file}`).metadata();
    assert.equal(metadata.width, size);
    assert.equal(metadata.height, size);
  }
});
