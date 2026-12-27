import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildHashRoute,
  createUniqueSlug,
  parseHashRoute,
  slugifySubpartTitle,
} from './portfolioRouter';

test('slugifySubpartTitle normalizes spaces, punctuation, and empty input', () => {
  assert.equal(slugifySubpartTitle('Science Exhibition 2026!'), 'science-exhibition-2026');
  assert.equal(slugifySubpartTitle('  Research & Notes  '), 'research-notes');
  assert.equal(slugifySubpartTitle('   '), 'portfolio-subpart');
});

test('createUniqueSlug appends incrementing suffix when slug is taken', () => {
  assert.equal(createUniqueSlug('Awards', ['gallery']), 'awards');
  assert.equal(createUniqueSlug('Awards', ['awards']), 'awards-2');
  assert.equal(createUniqueSlug('Awards', ['awards', 'awards-2']), 'awards-3');
});

test('parseHashRoute and buildHashRoute round-trip built-in and custom subpart routes', () => {
  assert.deepEqual(parseHashRoute(''), { page: 'home' });
  assert.deepEqual(parseHashRoute('#/'), { page: 'home' });
  assert.deepEqual(parseHashRoute('#/academics'), { page: 'academics' });
  assert.deepEqual(parseHashRoute('#/achievements/'), { page: 'achievements' });
  assert.deepEqual(parseHashRoute('#/subpart/science-fair-2026'), {
    page: 'subpart',
    subpartId: 'science-fair-2026',
  });
  assert.deepEqual(parseHashRoute('#/unknown-route'), { page: 'home' });

  assert.equal(buildHashRoute({ page: 'home' }), '#/');
  assert.equal(buildHashRoute({ page: 'gallery' }), '#/gallery');
  assert.equal(
    buildHashRoute({ page: 'subpart', subpartId: 'science-fair-2026' }),
    '#/subpart/science-fair-2026',
  );
});
