---
slug: /collections
---

# Collections

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Transform a list of labels {#transform-a-list}

Use Java 25 collections, streams, and records to model and transform application data. To normalize form labels, strip surrounding whitespace, drop empty labels, and keep the first instance of each cleaned value. In `stripsFiltersAndDeduplicatesLabelsInEncounterOrder` in [`JavaApplicationExamplesTest`](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/core/src/test/java/io/github/acwilan/laravel4j/core/JavaApplicationExamplesTest.java), the pipeline exercises that workflow with an ordered list.

`map(String::strip)` transforms each label, `filter` drops empty values, and `distinct()` deduplicates using equality. `toList()` returns an unmodifiable list in encounter order for ordered streams. Use `Collectors.groupingBy` to group records by an accessor. Provide `LinkedHashMap::new` when group iteration should follow first occurrence.

Use typed record accessors for known shapes. For one optional entry in dynamic data, use `Map.getOrDefault` if an absent key has a meaningful default. Inject `Clock` and use `Instant.now(clock)` for time-sensitive behavior that tests can control. These Java APIs require no additional dependency. See [Strings](./strings.md) for locale-aware display and truncation.
