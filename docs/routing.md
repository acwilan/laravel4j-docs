---
slug: /routing
---

# Routing

**Preview · [framework commit `36e3809`][revision]**

## Register a route {#register-a-route}

Register an HTTP method, path, and handler at startup. Use `get`, `post`,
`patch`, `delete`, or `on` with an uppercase method. A placeholder
such as `{id}` captures one segment. Static segments take precedence
over parameters. An unmatched path returns 404. An unsupported method on
a matched path returns 405 with an `Allow` header.

## Organize routes {#organize-routes}

Groups share a path prefix and [middleware](middleware.md). Give a route
a unique name and pass its placeholder values to `Router.url`. This
excerpt is from
[`ApplicationTest.dispatchesAnEncodedNamedUrlUnderNestedPrefixes`][application].

```java
var router = new Router();
Middleware passThrough = (request, next) -> next.handle(request);
router.group("/teams/{team}", passThrough, outer ->
        outer.group("/tasks", passThrough, inner ->
                inner.get("/{id}", "team.tasks.show", request ->
                        Response.text(200, request.pathParam("team") + ":" + request.pathParam("id")))));
String path = router.url("team.tasks.show", Map.of("team", "café +?", "id", 12));
```

This produces `/teams/caf%C3%A9%20%2B%3F/tasks/12`. The handler receives
the decoded value and returns `café +?:12`. Names are unique across
groups and methods. Unknown names and missing or extra parameters are errors.

## Register resource actions {#resource-routes}

Use `router.resource("/tasks", "tasks", "task", controller)` with a
`ResourceController`. Registration within a group inherits its prefix
and middleware. At the root, the controller actions map to these routes.

| Method | Path | Route name |
| --- | --- | --- |
| GET | `/tasks` | `tasks.index` |
| GET | `/tasks/create` | `tasks.create` |
| POST | `/tasks` | `tasks.store` |
| GET | `/tasks/{task}` | `tasks.show` |
| GET | `/tasks/{task}/edit` | `tasks.edit` |
| PUT, PATCH | `/tasks/{task}` | `tasks.update` for PUT |
| DELETE | `/tasks/{task}` | `tasks.destroy` |

See [`ApplicationTest.dispatchesResourceActions`][application] for a
controller and HTTP assertions. To expose only selected actions, register
individual routes as in the [JSON API sample][api].

[revision]: https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18
[application]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/test/java/io/github/acwilan/laravel4j/core/ApplicationTest.java
[api]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/json-api/README.md
