---
slug: /csrf
---

# CSRF protection

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

## Protect browser writes {#protect-browser-writes}

Apply `inertia.middleware()` to the browser route group, including the
sign-in and sign-out POSTs. Rendering an Inertia page creates or reuses a
session token and sends it in the `csrfToken` prop. Read that prop from the
current page and submit it in the `X-CSRF-Token` header alongside the
browser session cookie. The middleware checks every method except
`GET`, `HEAD`, and `OPTIONS` before executing the handler. Keep those
methods free of ordinary form writes. See the [middleware implementation](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/inertia/src/main/java/io/github/acwilan/laravel4j/inertia/Inertia.java)
and [Inertia guide](inertia.md).

## Handle a rejected submission {#handle-a-rejected-submission}

A missing or incorrect header, or a token whose session expired, returns
HTTP 403 with `Invalid CSRF token`. Reload the form to obtain the current
token and return to [sign-in](session-authentication.md) if the session
ended. In the [reading-list browser test](https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/authenticated-inertia/browser/reading-list.spec.ts),
a signed-in editor posts without the header, receives 403, and sees the
original title on reload. A valid token still leaves the [policy check](authorization.md)
to the handler.
