---
slug: /ai-agents
---

# Conversations and agents

**Preview · [framework commit `27ba2d7`][revision]**

Use `Agent` from `laravel4j-ai` to run a turn with a model and an explicit
set of tools. Keep a `Conversation` per application-owned thread. It holds
in-memory history, including user messages, model responses, and tool results.
Reuse it for follow-ups in the same thread. Your application owns access to
that history and any persistence across restarts.

## Run an agent and call an MCP tool locally {#local-walkthrough}

Use Java 25. From a working directory where you have already
[built and installed the framework preview](installation.md#preview-launcher),
run the pinned [inventory sample][sample]. Keep the same Maven repository
for the framework and sample builds. The sample uses a loopback HTTP server,
an in-memory catalog, and a scripted model. It needs no API key or external
service.

```sh
git clone https://github.com/acwilan/laravel4j-samples.git
cd laravel4j-samples
git checkout --detach 29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1
cd samples/ai-agent-mcp
./mvnw -B -ntp package
./mvnw -B -ntp exec:exec
```

Look for these lines in the output.

```text
You: How many notebooks are in stock?
MCP: notebook: 7
Agent: There are 7 notebooks in stock.
You: Could I order five?
Agent: Yes, five are available.
```

In [`InventoryDemo.run`][demo], the MCP client initializes and discovers
`check_stock`. The first scripted model response requests that tool for
`notebook`. An explicitly registered agent handler forwards the call to
the local MCP endpoint, which looks up the stock. The second scripted
response completes the turn. A third scripted response completes the
follow-up using the same conversation.

Run `bash verify.sh` from the sample directory. The [integration test][test]
asserts both completed turns, the actual MCP result, and the history sent
with the follow-up. The sample closes its client and server on exit.

## Register tools and handle turn outcomes {#turns}

Give each `Agent.RegisteredTool` a name, description, input schema and handler.
The schema describes the call to the model. The agent checks that arguments
parse as a JSON object. Validate required fields and authorize access in the
handler before using application data.

Set a positive step limit that counts provider calls per turn. A tool call
plus a final model reply needs at least two steps. Check `Turn.status()`
before treating the text as an answer. `COMPLETED` means the model returned
without another tool call. `STEP_LIMIT` means the agent ran out of steps and
skipped tool calls on the final step. `PROVIDER_FAILED` gives the caller a
safe failure message. An `InterruptedException` propagates to the caller.
See the [agent tests][agent-test] for these behaviors and safe tool errors.

## Generate the AI starter {#ai-starter}

From the shell where you [built the launcher](installation.md#preview-launcher),
choose a directory where `demo-ai` is available.

```sh
java -jar "$launcher" new demo-ai --starter ai
cd demo-ai
./mvnw verify
HTTP_HOST=127.0.0.1 HTTP_PORT=8080 java -jar target/demo-ai.jar
```

In a second terminal, run `curl -fsS http://127.0.0.1:8080/api/demo`.
Expect HTTP 200 with the following JSON.

```json
{"prompt":"What should I do next?","reply":"Pick one task and define its next action."}
```

Press Ctrl+C in the server terminal to stop it. The generated
`src/main/java/example/app/Routes.java` creates a fresh fake and conversation
per request. The starter demonstrates one turn. Use the inventory sample
for multiple turns and MCP, and [Model providers](ai-models.md#live-provider)
to connect a live model.

[revision]: https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd
[sample]: https://github.com/acwilan/laravel4j-samples/tree/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/ai-agent-mcp
[demo]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/ai-agent-mcp/src/main/java/example/agent/InventoryDemo.java
[test]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/ai-agent-mcp/src/test/java/example/agent/InventoryDemoTest.java
[agent-test]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/ai/src/test/java/io/github/acwilan/laravel4j/ai/AgentTest.java
