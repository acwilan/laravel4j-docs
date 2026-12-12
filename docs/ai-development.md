---
slug: /ai-development
---

# Agent-assisted development

**Preview · [framework commit `27ba2d7`][revision]**

Give your coding agent the application README, generated `AGENTS.md`, and
the Laravel4j version in `pom.xml`. The generated instructions link to the bundled
[framework development guide][generated].
Add project-specific notes to `AGENTS.md`, such as where routes are wired and how to
run tests with disposable services. For preview builds, include the framework
commit so the agent can resolve APIs against the exact source.

## Give the agent a verifiable task

1. Point it to the route registration, the affected service, and the nearest
   test. State the expected behavior and any existing behavior callers depend
   on.
2. Ask it to check package names and method signatures against the matching
   Laravel4j source and tests. Follow existing patterns for explicit routes,
   constructor injection, validation, and middleware.
3. Have it run `./mvnw verify` using Java 25. For Tasks UI changes, use the
   generated README's PostgreSQL and browser test instructions. Ask for the
   commands that ran, their results, and any remaining verification gaps.
4. Review the diff and the assertions. For AI features, use a
   [scripted provider](ai-models.md#fake-provider) to reproduce model responses
   and check what the application sends. Keep application secrets out of the
   agent's context and use local test data.

If you connect a development client to your application's [MCP endpoint](mcp.md),
give it an actor with access only to the tools and resources it needs. The
endpoint exposes the capabilities your application explicitly registers.

[revision]: https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd
[generated]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/docs/ai-development.md
