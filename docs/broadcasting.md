---
slug: /broadcasting
---

# Broadcasting

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

## Publish events to connected browsers {#publish-events}

Add `org.eclipse.jetty.ee11.websocket:jetty-ee11-websocket-jetty-server:12.1.15`
to the application for this preview. Register a `Broadcasting` instance with
`router.broadcasting` and bridge
selected application events with `broadcasting.listen`. Supply an exact
origin allowlist, a request-to-current-user resolver, an `Authorization`
policy, a subscribe ability, and a presence member projection. The
[broadcasting fixture][fixture] shows server registration, policy enforcement,
and a WebSocket client against a loopback server.

Jetty serves one receive-only subscription per WebSocket on
`/broadcasting?kind=private&channel=reports.42`. The first message is
`{"type":"subscribed"}`. An application event sends a JSON message with
`type` set to `event` and fields `event` and `data`. Publish after a
database commit when the browser needs to read the committed record.

## Authorize subscriptions and handle reconnects {#authorize-subscriptions}

| Kind | Upgrade check | Subscriber data |
| --- | --- | --- |
| `public` | The browser Origin must be explicitly allowed. | Events projected to that channel. |
| `private` | Origin and subscription policy for the resolved user and requested channel. | Events for authorized subscribers. |
| `presence` | Same policy check as private channels. | Events and updated rosters. Multiple connections for the same stable member ID share a roster entry. |

Authorize protected subscriptions in the supplied resolver and policy during
the upgrade. For session authentication, connect to the app's host so the
browser can send the session cookie. Use `wss:` for HTTPS pages. Project only
profile fields all authorized presence members may see. Expect HTTP 403 for
a rejected Origin or policy, and HTTP 400 for invalid channel parameters.
Sending application messages to the socket closes the connection for a
policy violation. Close the socket on sign-out. Authorization runs again
when a client reconnects.

Subscribers are held in memory inside the serving JVM. No broker is required
for one instance. Events dispatched from an independent worker or another web
replica need an application-provided cross-process transport to reach those
subscribers. Failed sends disconnect the socket. Reconnect and read current
state over HTTP to recover missed changes because there is no replay or
delivery retry.

[fixture]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/test/java/io/github/acwilan/laravel4j/core/BroadcastingTest.java
