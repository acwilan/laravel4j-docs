---
slug: /session-authentication
---

# Session authentication

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

## Use the database-backed authenticator {#database-backed-authenticator}

Apply the [identity schema](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/main/resources/io/github/acwilan/laravel4j/core/session-auth.sql)
through your migrations and construct `SessionAuth` with the application’s
PostgreSQL data source. Register routes explicitly and put browser form
submissions behind [CSRF protection](csrf.md). On valid credentials
`signIn` renews the session ID and stores the user ID and session version.
An unknown email or wrong password returns an empty result. Give both
failures the same form response. `currentUser` checks the identity against
the database, including its session version. Use `requireUser(guest)` on
protected routes and supply the response for guests, such as a redirect
to sign-in. `signOut` invalidates the session. See [SessionAuth](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/main/java/io/github/acwilan/laravel4j/core/SessionAuth.java)
and the [Tasks routes](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/src/main/java/example/tasks/AccountRoutes.java).

## Walk through a browser session {#browser-session}

The [Authenticated Inertia sample](https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/authenticated-inertia/README.md) uses demo accounts and
an in-memory session store. In [`Main.signIn`](https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/authenticated-inertia/src/main/java/example/inertia/Main.java),
after validating the demo credentials, the handler establishes identity
with this excerpt:

```java
request.renewSessionId();
request.session().put(ACCOUNT, account);
return inertia.redirect(request, "/reading-list");
```

Run `bash verify.sh` in that sample using Java 25, Node.js 24, Chromium,
and the pinned framework installed locally. The
[browser tests](https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/authenticated-inertia/browser/reading-list.spec.ts) visit the reading list
as a guest, follow the redirect to sign-in, save as an editor, and verify
that signing out sends a subsequent visit back to sign-in. The demo uses
its own session attributes. Use [account recovery](account-recovery.md) with
the database-backed authenticator to invalidate existing browser identities
after a password reset.
