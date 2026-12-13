---
slug: /account-recovery
---

# Account recovery

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

## Issue and redeem a reset link {#reset-link}

Create `AccountLinks` with the same PostgreSQL data source as
[session authentication](session-authentication.md). On a forgot-password
POST, call `issuePasswordReset(email)` and send the token through your
mail integration when present. Return the same message for known and
unknown accounts. Build the link from a configured public origin and keep
its token out of logs. The [Tasks routes](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/src/main/java/example/tasks/AccountRoutes.java)
deliver through the configured mail service and redeem the token on a
CSRF-protected POST with the new password.

[`AccountLinks`](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/main/java/io/github/acwilan/laravel4j/core/AccountLinks.java) stores a digest, gives the reset
token 30 minutes, and replaces the previous token for the same account
and purpose when issuing a new one. Successful redemption consumes the
token, replaces the password hash, and advances the session version in
one database statement. Existing signed-in sessions then fail the user
lookup. Invalid, expired, replayed, and wrong-purpose tokens fail. The
Tasks form shows a generic invalid-link error and lets the user request
another link.

The [Tasks integration tests](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/src/test/java/example/tasks/TasksIT.java)
capture mail locally, redeem a reset link, retry it, and check that the
old browser session and password lose access. Use the same fixture for
expiry checks. [Email verification](email-verification.md) uses a separate
token purpose.
