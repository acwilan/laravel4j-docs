---
slug: /email-verification
---

# Email verification

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

## Gate features on verified email {#gate-verified-features}

Once the user has [signed in](session-authentication.md), call
`AccountLinks.emailVerified(user)` before features that require a confirmed
address. The Tasks starter
uses this check on its email-status page to confirm verification or offer
to resend the email. See the
[Tasks routing and account flows](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/src/main/java/example/tasks/AccountRoutes.java).

Issue a link with `issueEmailVerification(user)` and send it to the
account’s address. The Tasks confirmation page submits the token in a
CSRF-protected POST. [AccountLinks](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/main/java/io/github/acwilan/laravel4j/core/AccountLinks.java) checks the
verification purpose and a 60-minute deadline, consumes the token, and
sets the verification timestamp for the account. Reissuing replaces
the previous link. Invalid, expired, consumed, and wrong-purpose links
fail, and the starter displays a generic invalid-link error.

The [Tasks integration tests](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/src/test/java/example/tasks/TasksIT.java)
use captured mail to verify the account, retry a consumed token, and
reject expired links. They also try a verification token on the
[password reset](account-recovery.md) endpoint before successfully
redeeming it for verification.
