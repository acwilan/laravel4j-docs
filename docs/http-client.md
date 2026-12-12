---
slug: /http-client
---

# HTTP client

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Call a JSON service {#call-a-json-service}

Use `OutboundHttpClient` from `io.github.acwilan.laravel4j:laravel4j-core`. Create one client for a configured upstream at startup, inject it into your gateway, and close it at shutdown. Supply the base URI and any authentication headers from application configuration. The upstream owns the API contract, credentials, and idempotency behavior.

Use `get` for reads or `sendJson` to serialize a Java value as a request body. Pass targets such as `messages?lang=en%20US` to resolve under the base path. A leading slash starts at the origin root. Absolute URIs, authorities, and fragments are rejected. Define endpoint paths in the gateway and encode dynamic path segments and query values.

Inspect `status()` or call `throwIfFailed()` before decoding a successful body with `json(MyRecord.class)`. HTTP failures return a response; transport and JSON failures can raise `IOException`. `StatusException` retains the response for diagnosis. See `sendsConfiguredHeadersAndRoundTripsTypedJson` in [OutboundHttpClientTest](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/core/src/test/java/io/github/acwilan/laravel4j/core/OutboundHttpClientTest.java) for the request and expected 201 response.

## Bound retries and test failures {#bound-retries}

The defaults are a 10-second connection timeout, a 30-second per-attempt timeout including the response body, and one attempt. With `retry(attempts, delay)`, eligible requests retry connection errors, timeouts, and 502, 503, or 504 responses without a `Retry-After` header. POST and PATCH require `RetryMode.ALLOW_NON_IDEMPOTENT` to replay. Opt in only when the operation can be safely repeated, such as with an upstream idempotency key.

Use `builder.fake(exchange)` in a test to exercise the request and retry logic with a controlled response or exception. The `retriesATransportTimeoutUsingTheFake` fixture checks a GET that succeeds on its second attempt without contacting an upstream.
