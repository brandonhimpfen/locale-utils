# locale-utils

[![Support Open Work](https://img.shields.io/badge/Support-Open%20Work-0A0A0A?style=flat&logo=github)](https://github.com/brandonhimpfen/support) 
[![GitHub Sponsor](https://srv-cdn.himpfen.io/badges/github/github-flat.svg)](https://github.com/sponsors/brandonhimpfen) 
[![Buy Me a Coffee](https://srv-cdn.himpfen.io/badges/buymeacoffee/buymeacoffee-flat.svg)](https://buymeacoffee.com/brandonhimpfen) 
[![Ko-Fi](https://srv-cdn.himpfen.io/badges/kofi/kofi-flat.svg)](https://ko-fi.com/brandonhimpfen) 
[![PayPal](https://srv-cdn.himpfen.io/badges/paypal/paypal-flat.svg)](https://paypal.me/brandonhimpfen)

A lightweight utility for handling locales and common formatting tasks.

`locale-utils` provides a small set of helpers for normalizing locale identifiers and formatting numbers, currency, and dates using the built-in `Intl` APIs.

## Why this project exists

Locale handling is a small but recurring source of inconsistency in applications.

One part of a system may expect canonical locale values. Another may need currency formatting. A third may need date formatting for display.

This package provides a minimal, consistent utility layer for common locale-related tasks without introducing a full internationalization framework.

## What is included

- Locale normalization.
- Locale part extraction.
- Number formatting.
- Currency formatting.
- Date formatting.
- Supported locale checks.

## Install

```bash
npm install locale-utils
```

## Example

```js
import {
  normalizeLocale,
  formatNumber,
  formatCurrency,
  formatDate
} from 'locale-utils';

const locale = normalizeLocale('en-ca');
const number = formatNumber(1234567.89, locale);
const price = formatCurrency(19.99, locale, 'CAD');
const date = formatDate('2026-03-28T12:00:00Z', locale, {
  dateStyle: 'long'
});

console.log({ locale, number, price, date });
```

## Design Principles

This project is intentionally minimal.

It focuses on a narrow set of locale and formatting helpers that can be reused across applications. It does not attempt to replace full i18n libraries or translation systems.

## License

MIT
