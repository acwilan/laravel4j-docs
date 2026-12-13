---
slug: /redis
---

# Redis

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

## Configure a standalone server {#configure-redis}

Add `io.github.acwilan:laravel4j-redis` at the
[installed preview version](installation.md). For local development set
`REDIS_URL=redis://127.0.0.1:6379/0`. The path selects the Redis logical
database. Use `rediss://` for TLS and supply any credential-bearing URI
through application secrets. The adapter uses a standalone Jedis pool.
The [Redis fixture][test] exercises Redis 8.2 and selects database 1.

## Store strings and choose a cache store {#store-strings}

Create one `RedisStore.from(Environment.system())` at startup, inject
it where needed, and close it at shutdown. Use `set(key, value)` for a
string with no expiration or `set(key, value, ttl)` for an expiring
value. `get(key)` returns an empty optional for a missing or expired key.
Connection and command errors propagate as Jedis exceptions. Use
application-specific key prefixes to avoid collisions.

Use `RedisCacheStore.from(environment, namespace)` for the
[cache contract and named leases](cache.md#lock-leases). Share the
server, logical database, and namespace between participating instances.

[test]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/redis/src/test/java/io/github/acwilan/laravel4j/redis/RedisStoreTest.java
