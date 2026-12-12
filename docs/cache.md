---
slug: /cache
---

# Cache and locks

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Choose a cache store {#choose-a-store}

Inject `io.github.acwilan.laravel4j.core.cache.CacheStore` to cache
strings. Read with `get`, store with `put(key, value, ttl)` or
`forever(key, value)`, and invalidate with `forget`. Use `add` to
write atomically only when a key is missing or expired. Use non-null
keys and values without NUL characters. TTLs and leases use whole
milliseconds and require at least one millisecond.

| Store | Setup | Operational limits |
| --- | --- | --- |
| `MemoryCacheStore` in `laravel4j-core` | Share one instance within a JVM. It needs no service. | Values and leases disappear on restart and are scoped to that instance. Call `purgeExpired()` periodically if you create many distinct keys. |
| `PostgresCacheStore` in `laravel4j-database` | Add the PostgreSQL driver, copy the [cache schema][schema] into a new Flyway migration, and pass an autocommit `database.sql()` and namespace. | Instances use the same primary, schema, and namespace. PostgreSQL supplies the clock. Delete expired rows from both tables using `expires_at <= clock_timestamp()` to reclaim space. |
| `RedisCacheStore` in `laravel4j-redis` | Use the [standalone Redis setup](redis.md), pass a namespace, and close the store at shutdown. | Instances share one server, logical database, and namespace. Use a non-evicting configuration for leases. Data loss or failover can invalidate a lease, and restart durability depends on Redis persistence. |

Run the [application services sample][sample] to try the memory store
locally. Create a note and read its summary twice within five minutes.
Both responses contain the same summary, and `X-Cache` changes from
`MISS` to `HIT`. Its verification script exercises this workflow on a
loopback server with temporary storage.

## Acquire and release a lease {#lock-leases}

Call `tryLock(name, lease)` once. An empty optional means another owner
holds the lease. On success, keep the returned UUID and call
`releaseLock(name, owner)` in a `finally` block. The lock key space is
separate from cached values. Every acquisition gets a new token, and a
late release cannot remove the successor's lease. Store failures propagate
to the caller.

Size the lease for the critical section. If the lease expires during
work, another caller can acquire it while the first is still running.
Use a database constraint or a fencing mechanism for writes that must
remain exclusive after lease expiry. The [cache contract fixture][test]
covers acquisition, expiration, and owner-checked release.

[sample]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/application-services/README.md
[schema]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/database/src/main/resources/io/github/acwilan/laravel4j/database/cache/postgres.sql
[test]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/redis/src/test/java/io/github/acwilan/laravel4j/redis/CacheStoreContractTest.java
