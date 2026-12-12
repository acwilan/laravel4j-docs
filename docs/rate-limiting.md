---
slug: /rate-limiting
---

# Rate limiting

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Choose a quota and identity {#choose-a-quota}

Construct [RateLimiter](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/core/src/main/java/io/github/acwilan/laravel4j/core/RateLimiter.java) with a cache store and
register its middleware around the routes to throttle. Use
`route(policy, maxRequests, window)` for one quota shared by all requests
using that policy and settings. Use `account(policy, maxRequests, window, accountKey)`
for a quota per application-derived account key. Resolve a trusted, nonblank
key before the limiter runs. Give unrelated quotas distinct policy names.
Use a shared cache for a quota shared between instances, and keep their
clocks aligned. The window must be a positive whole number of seconds.

## Read quota and retry headers {#retry-headers}

The limiter counts hits in fixed windows aligned to epoch time and adds
`X-RateLimit-Limit` and `X-RateLimit-Remaining`. A request over the limit
returns 429 before the handler, with `Retry-After` in seconds,
`X-RateLimit-Reset` as the next window’s epoch second, and
`Cache-Control: no-store`. For a route quota of two per minute, the third
request in the same window returns 429 with zero remaining. Retry in the
next window using the response’s delay.

The [cache contract fixture](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/redis/src/test/java/io/github/acwilan/laravel4j/redis/CacheStoreContractTest.java)
exercises separate account counters and a fresh quota after a window
boundary. Apply limits to expensive routes such as
[sign-in](session-authentication.md) and [recovery requests](account-recovery.md)
using policies appropriate to each endpoint.
