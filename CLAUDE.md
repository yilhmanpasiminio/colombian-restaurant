# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A static, single-page website for a Colombian restaurant ("Sabor Colombiano"). No build tools,
no frameworks, no package manager — plain HTML/CSS/JS served directly from disk or any static file server.

## Running locally

Open `index.html` directly in a browser, or serve the directory to avoid any file:// quirks:

```
npx serve .
```

There is no build/lint/test tooling in this repo.

## Architecture

- `index.html` — single page with all sections (nav, hero, about, menu, contact, footer). Static
  text elements are tagged with `data-i18n="<key>"`; the menu section is an empty `#menu-list`
  container populated entirely by JS.
- `css/style.css` — all styling. Palette is defined once as CSS custom properties in `:root`
  (`--color-gold`, `--color-blue`, `--color-red`, `--color-cream`, `--color-text`), inspired by the
  Colombian flag but muted for a restaurant feel. Reuse these variables rather than hardcoding colors.
- `js/script.js` — single script, no modules/bundler. Contains three data/logic pieces:
  - `translations` — flat `{ en: { key: text }, es: { key: text } }` map for static UI strings.
    Keys correspond 1:1 to `data-i18n` attributes in `index.html`.
  - `menuData` — array of `{ category: {en, es}, items: [{ name: {en,es}, description: {en,es}, price: {en,es} }] }`.
    This is the source of truth for menu content; the DOM never hardcodes menu items.
  - Rendering logic — `applyTranslations(lang)` swaps `textContent` for all `[data-i18n]` elements;
    `renderMenu(lang)` rebuilds `#menu-list` from `menuData`; `setLanguage(lang)` drives both plus the
    toggle button label. Language state lives in memory only (`currentLang`), not persisted across reloads.

## Adding content

- New static text: add the element with `data-i18n="section.key"` in `index.html`, then add matching
  `en`/`es` entries in `translations` in `js/script.js`.
- New menu items: add an entry to the appropriate category in `menuData` (or a new category object) —
  no HTML changes needed, the menu section renders entirely from this array.
