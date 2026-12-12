---
slug: /middleware
---

# Middleware

**Preview · [framework commit `27ba2d7`][revision]**

## Before and after the handler {#before-and-after-the-handler}

Middleware receives a request and a `next` handler. Call
`next.handle(request)` to continue, then inspect or augment the response.
Return a response directly to short-circuit. An outer layer can still
process the response returned by an inner layer that short-circuits.

## Choose a scope {#choose-a-scope}

Use `Router.group` to apply a layer to the routes registered inside it.
A group at `"/"` adds no prefix. Nested groups run the outer middleware
first on the way in and last on the way out. This excerpt is from
[`ApplicationTest.dispatchesResourceActions`][application].

```java
var router = new Router();
router.group("/api", (request, next) -> next.handle(request).withHeader("X-Outer", "yes"), outer ->
        outer.group("/v1", (request, next) -> next.handle(request).withHeader("X-Inner", "yes"), inner ->
                inner.resource("/tasks", "tasks", "task", new TaskResource())));
```

`GET /api/v1/tasks/42` receives both headers. The same test suite
exercises middleware order and short-circuiting. The
[authenticated Inertia sample][auth] applies its middleware to pages
and form routes and mounts its static asset routes separately.

[revision]: https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd
[application]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/core/src/test/java/io/github/acwilan/laravel4j/core/ApplicationTest.java
[auth]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/authenticated-inertia/README.md
