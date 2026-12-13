---
slug: /strings
---

# Strings and text helpers

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

## Normalize keys and format display text {#normalize-keys}

Use Java `String` methods for literal comparison, trimming, and replacement. Use `Locale.ROOT` for case-normalized internal keys and pass the user's locale for display casing and number formatting. [`JavaApplicationExamplesTest`](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/test/java/io/github/acwilan/laravel4j/core/JavaApplicationExamplesTest.java) checks that lowercasing `INBOX` yields `inbox` for the root locale and `ınbox` for Turkish.

## Truncate text for display {#truncate-text}

Java's `String.length()` counts UTF-16 code units. For display limits, the `UnicodeText` helper in `laravel4j-core` counts extended grapheme clusters using ICU4J. A cluster can include multiple code points, as with a joined emoji or a letter followed by a combining accent.

For a preview such as `UnicodeText.truncate("👩🏽‍💻 Café", 1, "…")`, the result is `👩🏽‍💻…`. The limit counts source clusters. The helper appends the suffix only when it shortens the input. Pass an empty suffix to omit it. [`UnicodeTextTest`](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/test/java/io/github/acwilan/laravel4j/core/UnicodeTextTest.java) checks emoji and combining accents as well as invalid limits and null inputs.
