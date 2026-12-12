---
slug: /validation
---

# Validation

**Preview · [framework commit `27ba2d7`][revision]**

## Validate a JSON payload {#json-validation}

Declare Jakarta Validation constraints on a request record. Decode the
body and validate it before you write anything. This excerpt is from
[`BookApi.create`][book].

```java
CreateBook input;
try {
    input = request.json(CreateBook.class);
} catch (HttpException error) {
    return Response.json(error.status(), Map.of("message", error.getMessage()));
}
validation.validate(input);
```

`Validation.validate` returns valid input. On failure it stops the handler
and the application returns 422 with a `message` and an `errors` map from
field names to arrays of messages. In the [JSON API sample][api], POST
an empty object to see the `title` error `Enter a title.`. Supply a
nonblank title of at most 120 characters to receive 201.

Create the validator at startup and close it on shutdown. The sample
owns it in `BookApi.main` through try-with-resources.

## Return form errors {#form-validation}

Use `validation.errors(input)` when the handler owns the failure
response. It returns one message per invalid field and an empty map
for valid input. In [`Main.save`][reading], the handler flashes errors
and redirects to the [Inertia](inertia.md) page that owns the form.

```java
var input = request.json(TitleInput.class);
var errors = validation.errors(input);
if (!errors.isEmpty()) {
    return inertia.invalid(request, "/reading-list", errors);
}
```

For a [server-rendered form](server-rendered-views.md), pass field errors
to the view model and render the form again. To translate messages, wrap
the route in [localization middleware](localization.md#localize-validation).

[revision]: https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd
[book]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/json-api/src/main/java/example/jsonapi/BookApi.java
[api]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/json-api/README.md
[reading]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/authenticated-inertia/src/main/java/example/inertia/Main.java
