---
slug: /errors
---

# HTTP error handling

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

Use route responses for expected client failures and the application error
handler for unexpected request exceptions. The router returns HTTP 404 for
an unknown route and 405 for an unsupported method. See
[validation](validation.md) for rejected input and [CSRF protection](csrf.md)
for rejected form submissions.

## Report unexpected exceptions {#unexpected-exceptions}

The default [`ErrorHandling`][handler] reports the failure through the JVM
system logger and responds with HTTP 500 and `Internal Server Error`. Keep
exception details in operational logs. For a custom response or an error
reporting service, pass an `ErrorHandling` to `Application.start`. Its
reporter receives the HTTP method and exception, and its renderer supplies
a public 5xx response.

If the reporter throws a runtime exception, the framework logs the original
failure and the reporter failure. If rendering fails or returns a response
outside the 5xx range, the framework logs the renderer failure and returns
the generic 500. [`ApplicationTest`][test] exercises the default response,
custom hooks, and fallback over HTTP.

See [logging](logging.md) to locate the corresponding event and
[deployment](deployment.md#probe-the-web-service) to diagnose probe failures.

[handler]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/main/java/io/github/acwilan/laravel4j/core/ErrorHandling.java
[test]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/test/java/io/github/acwilan/laravel4j/core/ApplicationTest.java
