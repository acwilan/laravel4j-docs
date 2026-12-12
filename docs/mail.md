---
slug: /mail
---

# Mail

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Send plain-text mail {#send-mail}

Add `io.github.acwilan.laravel4j:laravel4j-messaging` at the framework version. Construct a `MailTransport` at startup and inject it into services that send mail. Call `send` with a `MailMessage` containing the recipient, subject, and plain-text body. Handle delivery exceptions at the application boundary so you can report or retry a failed send.

The Tasks starter builds `SmtpTransport` from `SMTP_HOST`, `SMTP_PORT`, `MAIL_FROM`, `SMTP_STARTTLS`, `SMTP_USERNAME`, and `SMTP_PASSWORD`. See [Settings](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/src/main/java/example/tasks/Settings.java) and [Main](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/src/main/java/example/tasks/Main.java). Use `127.0.0.1:1025` with a local relay for development. Your deployment provides the SMTP relay, sender identity, TLS settings, and credentials. Keep relay credentials in deployment secrets. Starting the starter does not require a reachable relay.

## Inspect mail in tests {#inspect-mail-in-tests}

Inject `MailFake` as the transport and assert on its `messages()` snapshot. Use `poll(timeout)` when your service sends asynchronously. The [Tasks HTTP fixture](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/src/test/java/example/tasks/TasksIT.java) uses the fake for account mail. For a message routed by application channel, see [Notifications](./notifications.md).
