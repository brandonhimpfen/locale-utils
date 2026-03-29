import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeLocale,
  getLocaleParts,
  formatNumber,
  formatCurrency,
  formatDate,
  isSupportedLocale
} from '../src/index.js';

test('normalizeLocale canonicalizes locale tags', () => {
  assert.equal(normalizeLocale('en-ca'), 'en-CA');
});

test('getLocaleParts returns language and region', () => {
  assert.deepEqual(getLocaleParts('fr-CA'), {
    locale: 'fr-CA',
    language: 'fr',
    region: 'CA'
  });
});

test('formatNumber returns a string', () => {
  const value = formatNumber(1234.56, 'en-US');
  assert.equal(typeof value, 'string');
  assert.match(value, /1/);
});

test('formatCurrency returns a string', () => {
  const value = formatCurrency(19.99, 'en-US', 'USD');
  assert.equal(typeof value, 'string');
  assert.match(value, /19|20/);
});

test('formatDate returns a string', () => {
  const value = formatDate('2026-03-28T12:00:00Z', 'en-US', { dateStyle: 'long' });
  assert.equal(typeof value, 'string');
  assert.ok(value.length > 0);
});

test('isSupportedLocale returns a boolean', () => {
  assert.equal(typeof isSupportedLocale('en-US'), 'boolean');
});
