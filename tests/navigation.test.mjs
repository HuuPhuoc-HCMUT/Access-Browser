import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolveAddress } from '../src/navigation.mjs';

test('opens ordinary URLs and searches text', () => {
  assert.equal(resolveAddress('example.com'), 'https://example.com/');
  assert.equal(resolveAddress('https://example.com/path'), 'https://example.com/path');
  assert.equal(resolveAddress('open source'), 'https://www.google.com/search?q=open%20source');
});
test('rejects empty inputs and non-web protocols', () => {
  assert.equal(resolveAddress(''), null);
  assert.equal(resolveAddress('file:///etc/passwd'), null);
  assert.equal(resolveAddress('javascript:alert(1)'), null);
});
