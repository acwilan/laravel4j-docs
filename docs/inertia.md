---
slug: /inertia
---

# Inertia

**Preview · [framework commit `36e3809`][revision]**

## Respond with a page {#respond-with-a-page}

Create `Inertia` with the [built Vite assets](assets.md) and a default
page title. Mount `inertia.middleware()` around the page and write
routes. Return a component name the frontend can resolve and a map
of props. This excerpt from [`Main.register`][reading] serves a sign-in
form alongside its submission endpoint.

```java
router.group("/", inertia.middleware(), routes -> {
    routes.get("/", request -> inertia.redirect(request, "/reading-list"));
    routes.get("/sign-in", inertia.render("SignIn", Map.of()));
    routes.post("/sign-in", this::signIn);
    routes.post("/sign-out", this::signOut);
    routes.get("/reading-list", this::show);
    routes.post("/reading-list", this::save);
});
```

A normal visit gets HTML with the initial page and asset tags.
An Inertia visit gets a JSON page with the component, props, URL, and
asset version. For request-specific props, use
`inertia.render(request, component, props)` inside the handler.

## Handle form submissions {#handle-form-submissions}

The page exposes a session-backed `csrfToken` prop. Send it as
`X-CSRF-Token` on form writes so the middleware can validate it before
dispatch. After saving, return `inertia.redirect(request, path)`.
For invalid input, use [`validation.errors`](validation.md#form-validation)
and `inertia.invalid(request, path, errors)`. The next GET of that
destination consumes the flashed errors and exposes them as page props.
The adapter owns the `errors` and `csrfToken` prop names.

Run the [authenticated Inertia sample][auth] to try sign-in, a valid
save, form validation, and server-side denial for an account that
cannot save.

## Limit page props and handle asset changes {#partial-and-deferred-props}

Same-component partial visits can include or exclude props.
`Inertia.lazy(supplier)` evaluates a prop when it is selected.
`Inertia.defer(group, supplier)` lists it in the initial response's
deferred groups so the client can fetch it separately. The middleware
instructs an Inertia GET with a stale asset version to reload using a
409 and `X-Inertia-Location`. See [`InertiaTest`][inertiaTest] for
partial and deferred props, error bags, and asset version handling.

[revision]: https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18
[reading]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/authenticated-inertia/src/main/java/example/inertia/Main.java
[auth]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/authenticated-inertia/README.md
[inertiaTest]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/inertia/src/test/java/io/github/acwilan/laravel4j/inertia/InertiaTest.java
