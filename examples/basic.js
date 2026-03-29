import {
  normalizeLocale,
  getLocaleParts,
  formatNumber,
  formatCurrency,
  formatDate,
  isSupportedLocale
} from '../src/index.js';

const locale = normalizeLocale('fr-ca');

console.log('Locale:', locale);
console.log('Parts:', getLocaleParts(locale));
console.log('Number:', formatNumber(1234567.89, locale));
console.log('Currency:', formatCurrency(49.99, locale, 'CAD'));
console.log('Date:', formatDate('2026-03-28T12:00:00Z', locale, { dateStyle: 'long' }));
console.log('Supported:', isSupportedLocale(locale));
