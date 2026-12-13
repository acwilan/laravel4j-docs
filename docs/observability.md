---
slug: /observability
---

# Observe a running application

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

Start with the [web probes](deployment.md#probe-the-web-service),
[process logs](logging.md), and [queue inspection commands](queue-workers.md#operate-workers).
Use these signals together when checking a rollout or investigating an incident.

| Symptom | What to check |
| --- | --- |
| The proxy reports the web instance down | Check liveness from the proxy network, then inspect the supervisor's JVM exit status and startup output. |
| Liveness is 200 and readiness is 503 | Check PostgreSQL connectivity, credentials, and pool saturation. Use migration status to inspect the schema separately. |
| HTTP 5xx increases after rollout | Compare the error rate and latency by route and release. Look up `http.request.failed` in the affected web instance's logs. |
| Ready jobs accumulate | Check worker process health, backend settings, and whether jobs are completing. Inspect failed IDs and confirm the handler or dependency has recovered before retrying. |

## Add metrics and traces {#metrics-and-traces}

To export telemetry, provision your application's instrumentation and
collector. The [framework integration example][integration] runs an
OpenTelemetry Java agent with the packaged JVM and sends JVM metrics and
supported HTTP instrumentation to an OTLP collector. Supply the agent on disk
and configure an endpoint, protocol, and any access settings for the
collector. Use distinct service names for web and worker processes.

Track request rate, final HTTP status, and latency percentiles by fixed
route template. Use sampled traces to investigate slow requests. For
workers, track queue depth, completion rate, failures, and how long jobs
wait to start. Use job IDs for investigation in logs or traces and keep
metric dimensions bounded. Verify telemetry in a staging environment by
sending a known request and processing a job, then checking the signals
under the expected service names.

[integration]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/docs/application-guide.md#send-metrics-and-inspect-requests
