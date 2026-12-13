---
slug: /ecosystem-integrations
---

# Billing and feature flags

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

Laravel4j supplies routing, request handling, and persistence primitives for
these workflows. The checkout gateway and flag evaluator live in application code.

## Redirect an account to checkout {#billing}

Build a billing gateway around the Java SDK for your payment provider and add that SDK to your app's POM. Wire the gateway into an authenticated POST route protected by [CSRF middleware](./csrf.md). Resolve the account and plan on the server, then create a Stripe Checkout Session or a Paddle transaction and use its checkout URL. Your app owns account-to-customer mapping and entitlements. Your provider owns payment collection and subscription events.

Validate the checkout URL against your configured HTTPS host before returning `Response.redirect`. Reject user information and ports other than the default HTTPS port. [`EcosystemIntegrationExamplesTest`](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/test/java/io/github/acwilan/laravel4j/core/EcosystemIntegrationExamplesTest.java) exercises valid checkout redirects and URL rejection using local fixture URLs. A valid result is a 303 response with the checkout
URL in the `Location` header. Configure provider credentials and environment-specific checkout hosts separately.

Update entitlements after verifying webhook signatures against the raw request body. Link the event to the local account and save the provider event ID in the same database transaction as the entitlement update to handle repeat delivery. Read entitlement state from your database on the checkout return page. Consult the [pinned application guide](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/docs/application-guide.md#redirect-to-stripe-or-paddle-checkout) for the two provider workflows.

## Evaluate a feature flag for an account {#feature-flags}

For a configuration-based rollout, inject an immutable account-to-boolean map into your application service. Resolve the account from the authenticated request and evaluate the flag once before selecting the implementation or adding a prop. Use `rollout.getOrDefault(accountId, false)` so accounts outside the rollout keep the existing behavior. Apply the same [authorization policy](./authorization.md) on both paths.

For a managed rollout, add the OpenFeature Java SDK and a compatible provider to your POM. Configure the provider at startup, pass the server-derived account ID as the targeting key, and use a default of `false`. Your provider manages rollout rules while your application supplies the identity and applies the result. The [local example fixture](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/test/java/io/github/acwilan/laravel4j/core/EcosystemIntegrationExamplesTest.java) checks enabled, disabled, and missing accounts with a map.
