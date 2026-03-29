function assertString(value, name) {
  if (typeof value !== 'string' || value.trim() === '') {
    throw new TypeError(`${name} must be a non-empty string`);
  }
}

export function normalizeLocale(locale) {
  assertString(locale, 'locale');
  return Intl.getCanonicalLocales(locale)[0];
}

export function getLocaleParts(locale) {
  const normalized = normalizeLocale(locale);
  const [language, ...rest] = normalized.split('-');
  const region = rest.length ? rest[rest.length - 1] : null;

  return {
    locale: normalized,
    language: language || null,
    region: region && region.length === 2 ? region : null
  };
}

export function formatNumber(value, locale = 'en-US', options = {}) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    throw new TypeError('value must be a valid number');
  }

  return new Intl.NumberFormat(normalizeLocale(locale), options).format(value);
}

export function formatCurrency(value, locale = 'en-US', currency = 'USD', options = {}) {
  if (typeof value !== 'number' || Number.isNaN(value)) {
    throw new TypeError('value must be a valid number');
  }
  assertString(currency, 'currency');

  return new Intl.NumberFormat(normalizeLocale(locale), {
    style: 'currency',
    currency: currency.toUpperCase(),
    ...options
  }).format(value);
}

export function formatDate(value, locale = 'en-US', options = {}) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new TypeError('value must be a valid Date or date-like input');
  }

  return new Intl.DateTimeFormat(normalizeLocale(locale), options).format(date);
}

export function isSupportedLocale(locale) {
  try {
    return Intl.DateTimeFormat.supportedLocalesOf([locale]).length > 0;
  } catch {
    return false;
  }
}

export default {
  normalizeLocale,
  getLocaleParts,
  formatNumber,
  formatCurrency,
  formatDate,
  isSupportedLocale
};
