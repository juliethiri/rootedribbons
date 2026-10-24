import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getStory, stories } from '../src/lib/content';

test('published story slugs resolve uniquely; unknown stories do not', () => {
  assert.equal(new Set(stories.map((item) => item.slug)).size, stories.length);
  for (const item of stories) {
    assert.match(item.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(item.sections.length > 0);
  }
  assert.equal(getStory('safer-sleep-and-sids')?.category, 'Safer sleep');
  assert.equal(getStory('missing'), undefined);
});
