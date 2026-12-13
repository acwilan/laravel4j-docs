---
slug: /logging
---

# Application and process logs

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

Collect stdout and stderr from the web and worker JVMs in the supervisor.
Attach the service name, instance, and deployed revision at collection time
so you can find the processes involved in a failed request or job.

## Find an unexpected request failure {#request-failure-logs}

The default [HTTP error handler][handler] writes a JSON **message** through
`System.Logger`. The JVM logger may add a prefix. Search for the event
`http.request.failed` and use its `method`, `exception`, and `location`
fields to locate the failure in code. When custom error hooks fail, search for
`http.error.reporter_failed` or `http.error.renderer_failed` in the web
process logs. See [HTTP error handling](errors.md) for the client response.

For application events, log a bounded operation name and the outcome. When
you add request correlation, use a trusted request identifier and carry it
in [request context](request-context.md) through the request work that needs
it. For a job, record its ID, type, and attempt in the worker's logs. Keep
credentials, cookies, bearer tokens, account links, and raw payloads out of
logs. Use [queue inspection](queue-workers.md#operate-workers) for details
that need restricted access.

Use [observability](observability.md) to correlate logs with health, traffic,
and queue behavior.

[handler]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/main/java/io/github/acwilan/laravel4j/core/ErrorHandling.java
