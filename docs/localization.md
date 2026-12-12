---
slug: /localization
---

# Localization

**Preview · [framework commit `27ba2d7`][revision]**

## Select a locale for each request {#request-locale}

Place UTF-8 `.properties` catalogs on the classpath. For a base name
`localization.messages`, put `messages.properties` and its locale
variants under `src/main/resources/localization/`. Construct
`Localization` with the base name, class loader, fallback locale, and
supported locales. Apply its middleware to the routes that read or
validate localized input.

A supported application preference supplied to `middleware(preference)`
wins. Otherwise the middleware negotiates from `Accept-Language` and
uses the configured fallback when there is no supported match.
`Localization.locale()` exposes the selected locale within the middleware.

## Translate and format catalog entries {#translate-messages}

Use `translate` with a map of named values for ICU formatting, including
plural messages. Lookup checks the selected locale and its parents,
then the fallback locale and root catalog. A missing entry returns its
key. This excerpt from
[`LocalizationTest.usesTheConfiguredFallbackAndReturnsMissingKeys`][localization]
uses the configured English fallback outside middleware.

```java
Map<String, Integer> count = Map.of("count", 2);

var translations = List.of(localization.translate("fruit", count),
        localization.translate("rootOnly", Map.of()), localization.translate("unknown", Map.of()));
```

The fixture returns `2 apples`, `Root entry`, and `unknown`.

## Localize validation {#localize-validation}

Run [validation](validation.md) inside the localized route. A constraint
message such as `@Size(min = 3, message = "{title.size}")` reads
`title.size` from the application catalog and interpolates constraint
parameters such as `{min}`. Set `validation.invalid` to translate
the top-level JSON 422 message. The
[`LocalizationTest.passesTheResolvedLocaleToValidation`][localization]
fixture checks localized field messages in both validation modes and
the top-level message in the 422 response.

[revision]: https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd
[localization]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/core/src/test/java/io/github/acwilan/laravel4j/core/LocalizationTest.java
