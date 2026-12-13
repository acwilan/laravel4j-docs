---
slug: /authorization
---

# Authorization

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

## Check the operation on the server {#check-the-operation}

Register a policy with `Authorization<User, Ability>` for the concrete
resource class and pass the current optional identity, requested ability,
and resource to `allows`. A missing identity or unregistered resource
class denies access. The policy returns a boolean so the handler can
choose the HTTP response. See [Authorization](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/main/java/io/github/acwilan/laravel4j/core/Authorization.java)
and its [tests](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/test/java/io/github/acwilan/laravel4j/core/AuthorizationTest.java).

In the [Authenticated Inertia sample](https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/authenticated-inertia/README.md),
[`Main.save`](https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/authenticated-inertia/src/main/java/example/inertia/Main.java) checks identity
after CSRF validation and returns 401 for a guest reaching the handler.
Its next check runs before it validates or saves the title:

```java
if (!authorization.allows(account, Ability.SAVE_TITLE, readingList)) {
    throw new HttpException(403, "Only editors can save a title.");
}
```

The same policy supplies `canEdit` for rendering the form. The
[browser suite](https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/authenticated-inertia/browser/reading-list.spec.ts) posts as a viewer with
a valid CSRF token and verifies the HTTP 403 and unchanged title. Run
`bash verify.sh` from the sample directory to exercise the editor, viewer,
and guest flows. For a bearer-authenticated route, enforce [scopes](api-tokens.md)
and then apply any resource-specific policy.
