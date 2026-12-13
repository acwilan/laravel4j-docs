---
slug: /server-rendered-views
---

# Server-rendered views

**Preview · [framework commit `36e3809`][revision]**

## Render a classpath template {#render-template}

Use `Views` from the `laravel4j-inertia` module to render a
FreeMarker template from a Java handler. Pass a class loader and
template root when you construct the renderer. Place the template under
that root in `src/main/resources`, for example `views/greeting.ftlh`.

In [`GreetingApp.render`][greeting], the renderer was constructed with
the root `"views"`. The handler supplies a model and sets a cache header
for the resulting HTML response.

```java
return views.render("greeting.ftlh", model).withHeader("Cache-Control", "no-store");
```

The [greeting template][template] reads the model values.
`Views.render` returns HTML with status 200 and escapes interpolated
values. A missing template or render error propagates to the caller.

## Render a form result {#render-form-result}

Register a GET route for the initial form and a POST route for its
submission. Use [`Request.form()`](requests.md#decode-input) to read
the submitted fields. In the [server-rendered HTML sample][html],
a valid name renders a greeting, while a blank name renders the form
with an inline message and HTTP 422. Try a name containing `&` to see
it displayed as text.

The sample serves plain CSS from the classpath using an explicit
route. To reference a bundled stylesheet from a template, pass a
`ViteAssets` instance to the `Views` constructor and follow the
[asset packaging guide](assets.md#reference-assets).

[revision]: https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18
[greeting]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/server-rendered-html/src/main/java/example/html/GreetingApp.java
[html]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/server-rendered-html/README.md
[template]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/server-rendered-html/src/main/resources/views/greeting.ftlh
