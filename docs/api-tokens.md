---
slug: /api-tokens
---

# Scoped API tokens

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

## Issue and enforce a scope {#enforce-a-scope}

Apply the [identity](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/main/resources/io/github/acwilan/laravel4j/core/session-auth.sql)
and [API auth](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/main/resources/io/github/acwilan/laravel4j/core/api-auth.sql)
schemas and construct `ApiTokens` with the PostgreSQL data source.
`issue(user, scopes)` returns a token ID for revocation and a secret to
hand to the caller once. The database stores a digest. Send the secret
in `Authorization: Bearer <token>` over HTTPS. At this revision tokens
have no built-in lifetime. Revoke them with `revoke(user, id)`, which
checks the owner. See [ApiTokens](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/main/java/io/github/acwilan/laravel4j/core/ApiTokens.java).

In the [scoped API tokens sample](https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/scoped-api-tokens/README.md),
[`TokenApp.start`](https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/scoped-api-tokens/src/main/java/example/scopedtokens/TokenApp.java)
requires every scope supplied to `requireScopes`. The handler receives
the authenticated principal.

```java
router.get("/api/reports", tokens.requireScopes(Set.of(READ_REPORTS), (request, principal) ->
        Response.json(200, Map.of("report", "Quarterly sales", "account", principal.user().email()))));
```

| Request to `GET /api/reports` | Result |
| --- | --- |
| Valid token with `reports:read` | 200 with the report and account email |
| Valid token with only `reports:write` | 403 with `WWW-Authenticate: Bearer error="insufficient_scope"` |
| Missing, invalid, or revoked bearer token | 401 with `WWW-Authenticate: Bearer` |

Run `bash verify.sh` with Java 25, the pinned local framework, and Docker.
The [sample tests](https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/scoped-api-tokens/src/test/java/example/scopedtokens/TokenAppTest.java)
start against PostgreSQL 18 and send HTTP requests with both scopes and
a revoked token. Add [resource authorization](authorization.md) when
the route also depends on ownership or the state of an individual record.
