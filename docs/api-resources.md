---
slug: /api-resources
---

# API resources

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

## Map database records to a response {#map-to-a-dto}

Use `io.github.acwilan.laravel4j.core.JsonResource<T, D>` to map an
application record or query projection to a public DTO. Define the fields
the caller is allowed to receive on the DTO, and load and authorize the
source before passing it to the mapper. For nested relationships, pass
the [related data](relationships.md) already loaded by the application.

The [`JsonResourceTest` fixture][test] maps an account with an email
address to an `AccountDto` containing only `id` and `name`. Its
`response(201, account)` call returns HTTP 201 and the following body.

```json
{"data":{"id":7,"name":"Ada"}}
```

## Return a collection or page {#collections-and-pages}

Use `collection(status, sources)` to preserve input order under the
`data` key. Use `page(status, sources, page, perPage, hasNext)` to
add `meta` with those three pagination fields, even for an empty page.
The page number and page size must be positive. The caller supplies the
slice and determines whether another page exists, for example by fetching
one extra row and excluding it from the response.

[test]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/test/java/io/github/acwilan/laravel4j/core/JsonResourceTest.java
