---
slug: /sessions
---

# Sessions

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

## Choose a session store {#choose-a-session-store}

The browser carries a session cookie and Jetty keeps the session data on
the server. The default store is in memory. Use the `Application.start`
overload that accepts `SessionStore.postgres(dataSource)` when multiple
instances need to read the same sessions. Give those instances the same
PostgreSQL database and store serializable values in session attributes.
The cookie uses `HttpOnly` and `SameSite=Lax` and the inactivity limit is
30 minutes. See [application setup](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/main/java/io/github/acwilan/laravel4j/core/Application.java) and the
[PostgreSQL fixture](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/inertia/src/test/java/io/github/acwilan/laravel4j/inertia/PostgresSessionTest.java).

## Read and retire sessions {#read-and-retire-sessions}

Use `request.existingSession()` for optional reads and
`request.session()` when writing data that needs a session. Store a
small identity or identifier and use typed reads such as
`session.get("accountId", Long.class)`. On sign-in,
`request.renewSessionId()` changes the ID of the existing session.
On sign-out, invalidate the session to discard its attributes. See
[session authentication](session-authentication.md) for the browser flow.

An expired session loses its identity and its [CSRF token](csrf.md).
The PostgreSQL fixture renders a form from one application instance,
submits it to another, then expires the persisted session. Submitting the
old cookie and token after expiry returns HTTP 403.
