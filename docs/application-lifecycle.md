---
slug: /application-lifecycle
---

# Application lifecycle

**Preview · [framework commit `36e3809`][revision]**

## Compose the application {#startup}

Read [configuration](configuration.md) at startup. Construct services and
pass them to handlers through constructors. Register routes before starting
Jetty. In [`BookApi.start`][book], the JSON API sample receives the validator
owned by `main`, builds a controller, and starts the configured router.

```java
var api = new BookApi(validation);
var router = new Router();
router.post(BOOKS, api::create);
router.get(BOOKS + "/{id}", api::show);
return Application.start("127.0.0.1", port, router);
```

Use `app.join()` in the entry point to wait for the server and
try-with-resources to close the application before its shared services.
In HTTP tests, pass port `0` and read the bound port with `app.port()`.

## Manage services with providers {#providers}

Pass an ordered list of fresh `ServiceProvider` instances to
`Application.start` when several parts of the app own startup resources.

1. `register()` creates resources owned by each provider, in list order.
2. After every registration succeeds, `boot(Router)` runs in list order
   with the same router. Connect services and register routes here.
3. Jetty starts accepting requests. Shutdown stops Jetty and closes
   providers in reverse order. On startup failure, the application closes
   providers whose registration was attempted. Handle partially initialized
   resources in `close()`.

The Tasks [`WebProvider`][web] receives its database provider in its
constructor, creates a validator in `register()`, and mounts routes in
`boot(Router)`. [`ApplicationTest`][application] exercises provider order
and cleanup after a failed registration.

## Follow an HTTP request {#request-lifecycle}

Jetty handles the request using virtual-thread support. The router matches
the path and method and makes the captured segments available on the
[`Request`](requests.md). The matched route's [middleware](middleware.md)
wraps the handler. When it returns, the application writes the
[response](responses.md) status, headers, and body where the method and
status allow a body. It also converts HTTP exceptions and validation
failures into responses.

[revision]: https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18
[application]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/test/java/io/github/acwilan/laravel4j/core/ApplicationTest.java
[book]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/json-api/src/main/java/example/jsonapi/BookApi.java
[web]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/src/main/java/example/tasks/WebProvider.java
