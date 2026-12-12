---
slug: /ai-models
---

# Model providers

**Preview · [framework commit `27ba2d7`][revision]**

Add `io.github.acwilan.laravel4j:laravel4j-ai` at your application's
`${laravel4j.version}`. The [AI starter](ai-agents.md#ai-starter) already
includes it. Inject a `ModelProvider` into the service that needs it and
choose the implementation during application setup.

[ModelProvider][contract] supports generation, text streaming, embeddings,
and image generation. Check `capabilities()` when choosing a provider for
a feature. Select a model that supports the operation and input you intend
to send. For example, the OpenAI adapter's text stream rejects tool
definitions and structured-output schemas.

## Test with scripted responses {#fake-provider}

Use a fresh `FakeModelProvider` in each independent test. Queue a
`ModelProvider.Generation` with `enqueueGeneration` for every expected model
request, in call order. Assert both the application result and what it sent
through `generationRequests()`, such as the model name and message history.
The fake throws if the script runs out. The
[`scriptsGenerationsInOrderAndRecordsRequests` test][fake-test] shows the setup
and assertions. In a tool-using turn, queue the tool request and the model's
final reply separately.

Use `enqueueStream`, `enqueueEmbeddings`, or `enqueueImage` for the other
operations. Fake-backed tests cover your request construction and response
handling. The [OpenAI adapter tests][openai-test] also exercise HTTP payloads
and errors against a local server with scripted responses.

## Connect a live provider {#live-provider}

For live inference with the bundled [OpenAI adapter][openai], construct
`OpenAiModelProvider` with an API key read from your application's secret
configuration. Choose a model available to that account and pass its ID in
the generation request or when constructing the agent. Keep the key out of
source, logs, and prompts. The adapter uses outbound HTTPS for live calls.

Use a live provider when you need to evaluate actual model replies, tool
selection, or compatibility with a model and account. The AI starter, local
inventory walkthrough, and tests above run without provider credentials.
MCP discovery, tool calls, and resource reads also work directly with an MCP
client. Authentication for that endpoint is configured independently of the
model provider.

[revision]: https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd
[contract]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/ai/src/main/java/io/github/acwilan/laravel4j/ai/ModelProvider.java
[fake-test]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/ai/src/test/java/io/github/acwilan/laravel4j/ai/FakeModelProviderTest.java
[openai-test]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/ai/src/test/java/io/github/acwilan/laravel4j/ai/OpenAiModelProviderTest.java
[openai]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/ai/src/main/java/io/github/acwilan/laravel4j/ai/OpenAiModelProvider.java
