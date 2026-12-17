const test = require('node:test');
const assert = require('node:assert');
const { slugify } = require('./slugify');
test('lowercases and hyphenates spaces', () => {
  assert.strictEqual(slugify('Hello World'), 'hello-world');
});
test('trims, strips punctuation and collapses separators', () => {
  assert.strictEqual(slugify('  Hello,  World! '), 'hello-world');
});
