---
slug: /responses
---

# Responses

**Preview · [framework commit `36e3809`][revision]**

## Set a status, body, and headers {#status-body-and-headers}

Choose `Response.json`, `text`, or `html` for a formatted body,
`bytes` for a body with an explicit media type, or `empty` for a
status without a body. `withHeader` returns a new response with the
supplied header.

The last line of [`BookApi.create`][book] returns the newly created
record as JSON and puts the retrieval path in the `Location` header.

```java
return Response.json(201, book).withHeader("Location", BOOKS + "/" + id);
```

Try the [JSON API sample][api]. A successful POST returns 201 and a
GET to the URL in `Location` returns the stored record with 200.

## Redirect after a browser write {#redirects}

`Response.redirect(path)` sends a 303 with a `Location` header,
so the browser follows the write with a GET. Use an application-owned
destination. For an [Inertia](inertia.md) route, use
`inertia.redirect(request, path)` to apply its local destination checks
and Inertia-specific behavior.

An uncaught `HttpException` becomes a plain-text response with its
status and message. A [validation failure](validation.md) becomes a
JSON 422. With default error handling, unexpected exceptions produce
a generic 500 response.

[revision]: https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18
[book]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/json-api/src/main/java/example/jsonapi/BookApi.java
[api]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/json-api/README.md
