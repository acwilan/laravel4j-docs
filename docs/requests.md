---
slug: /requests
---

# Requests

**Preview · [framework commit `36e3809`][revision]**

## Read route parameters and headers {#route-parameters-and-headers}

Use `request.method()` for the HTTP method, `path()` for the path,
and `url()` for the request URI with its query string. Look up a
header with `header(name)`, which returns an `Optional<String>`.

Read captured segments with `pathParam(name)` or pass a parser to convert
the value at the boundary. In [`BookApi.show`][book], a malformed numeric
ID produces a JSON 400. A valid ID with no corresponding book produces 404.

```java
long id;
try {
    id = request.pathParam("id", Long::parseLong);
} catch (HttpException error) {
    return Response.json(error.status(), Map.of("message", error.getMessage()));
}
```

## Decode query parameters and bodies {#decode-input}

| Input | Method | Result |
| --- | --- | --- |
| Query string | `query()` | UTF-8 values grouped by key |
| URL-encoded or multipart form | `form()` | Form fields grouped by key |
| Multipart uploads | `files()` | Uploaded files grouped by form field |
| `application/json` | `json(Input.class)` | Deserialized Java value such as a record |

Query and form values are lists. Check the list size when a field must
occur exactly once. This excerpt is from [`GreetingApp.submit`][greeting].

```java
var names = request.form().getOrDefault("name", List.of());
String name = names.size() == 1 ? names.getFirst().strip() : "";
```

Decode a JSON body once and pass the result to [validation](validation.md).
Malformed input produces 400 and an unsupported media type produces 415.
Body and query limits can produce 413 and 414 respectively. An uncaught
`HttpException` produces plain text. The [JSON API sample][api] catches
decode errors to return JSON. See [`RequestTest`][request] for repeated
parameters, malformed input, and size limits.

[revision]: https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18
[request]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/test/java/io/github/acwilan/laravel4j/core/RequestTest.java
[book]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/json-api/src/main/java/example/jsonapi/BookApi.java
[api]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/json-api/README.md
[greeting]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/server-rendered-html/src/main/java/example/html/GreetingApp.java
