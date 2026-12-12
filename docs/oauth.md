---
slug: /oauth
---

# OAuth sign-in and linking

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Register provider routes {#register-provider-routes}

Construct [OAuthSignIn](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/core/src/main/java/io/github/acwilan/laravel4j/core/OAuthSignIn.java) with the PostgreSQL data
source, `SessionAuth`, and a map of named providers after applying the
[identity and API auth schemas](api-tokens.md). For GitHub, the
[adapter](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/core/src/main/java/io/github/acwilan/laravel4j/core/GitHubOAuthProvider.java) takes a client ID, a client secret,
and a callback URL from a trusted public origin. Keep the secret in your
deployment environment. Use a fictitious URL such as
`https://app.example.test/oauth/github/callback` when writing local
configuration examples.

Register a guest start route that calls `beginSignIn`, a
[CSRF-protected](csrf.md) POST for signed-in users that calls `beginLink`,
and a callback route that calls `complete`. Handle its result by
redirecting to the appropriate page. Link the provider’s stable subject
to a local user. An unlinked identity must be linked from an authenticated
local session before it can sign in. See the
[local fake provider and route fixture](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/inertia/src/test/java/io/github/acwilan/laravel4j/inertia/PostgresApiAuthTest.java).

## Handle failed callbacks {#failed-callbacks}

The attempt uses state and PKCE, is bound to the initiating session and
provider, expires after ten minutes, and can be consumed once. An
expired, replayed, or mismatched callback returns 400. Start a new
attempt after a failure. Linking without a local identity returns 401,
a conflicting link returns 409, and a provider request failure returns
502. An existing local session attempting provider sign-in receives 409
and can use linking instead. The fake-provider tests cover callback
replay, expiry, and linking without real OAuth credentials. Use
[scoped API tokens](api-tokens.md) when clients need direct API access.
