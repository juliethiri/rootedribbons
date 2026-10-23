import { test } from 'node:test';
import assert from 'node:assert/strict';
import { clampSets, formatNaira, starterSetCost } from '../src/lib/programme';
import { getProgram, getStory, programs, stories } from '../src/lib/content';

test('calculator agrees with the recorded 240-set F&F budget', () => {
  assert.equal(starterSetCost * 240, 96000 + 199200);
  assert.equal(formatNaira(starterSetCost * 240), '₦295,200');
  assert.equal(formatNaira(starterSetCost * 5), '₦6,150');
});

test('invalid, fractional, and excessive quantities stay in the usable range', () => {
  for (const value of ['', 0, -9, 'not a quantity', Infinity]) assert.equal(clampSets(value), 1);
  assert.equal(clampSets(4.8), 4);
  assert.equal(clampSets(10001), 10000);
});

test('published programme and story slugs resolve uniquely; unknown content does not', () => {
  for (const collection of [programs, stories]) {
    assert.equal(new Set(collection.map((item) => item.slug)).size, collection.length);
    for (const item of collection) {
      assert.match(item.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      assert.ok(item.sections.length > 0);
    }
  }
  assert.equal(getProgram('first-steps-care-packs')?.status, 'Pilot in preparation');
  assert.equal(getStory('the-numbers-behind-the-care')?.category, 'Planning note');
  assert.equal(getProgram('missing'), undefined);
  assert.equal(getStory('missing'), undefined);
});
