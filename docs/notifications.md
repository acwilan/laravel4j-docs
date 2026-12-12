---
slug: /notifications
---

# Notifications

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Route delivery by channel {#route-delivery-by-channel}

Add `io.github.acwilan.laravel4j:laravel4j-messaging` at the framework version. Build a `Notifications` sender with a map from channel names to `NotificationSender` implementations. For email, map `mail` to `Notifications.mail(transport)` with your [mail transport](./mail.md). Supply your own implementation and provider configuration for other channels.

A `Notification` targets one named channel and carries the recipient, subject, and body. Calling `send(notification)` delivers on the caller's thread and rejects an unregistered channel. Use `NotificationFake` in place of a sender to inspect `deliveries()`, or wire a `MailFake` through the mail adapter to inspect the transport message. See `routesToTheNamedChannel` and `rejectsAnUnregisteredChannel` in [NotificationsTest](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/messaging/src/test/java/io/github/acwilan/laravel4j/messaging/NotificationsTest.java) and the [application services sample](https://github.com/acwilan/laravel4j-samples/tree/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/application-services#verify-and-clean-up).

## Deliver from a worker {#deliver-from-a-worker}

Construct `QueuedNotifications` with your [queue backend](./queue-workers.md) and call `dispatch(notification, maxAttempts, backoff)`. Register `QueuedNotifications.handler(sender)` under `QueuedNotifications.JOB_TYPE` in the worker. The web process enqueues the payload and the worker needs the same channel names and delivery configuration.

A failed send follows the queue retry policy. At-least-once processing can deliver twice if a worker stops after sending. Use provider idempotency where available when duplicates matter. Keep credentials and sensitive links out of notification payloads because the recipient and body can remain in queue and failed-job storage.
