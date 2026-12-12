---
slug: /mcp
---

# MCP tools and resources

**Preview · [framework commit `27ba2d7`][revision]**

Use the Model Context Protocol (MCP) to expose selected application operations
and data to an MCP client. Add `io.github.acwilan.laravel4j:laravel4j-mcp` at
your application's `${laravel4j.version}`. An MCP endpoint can run without
a model provider.

## Mount an authenticated endpoint {#mount}

Construct [`McpEndpoint`][endpoint] with a server name and version, a
function that resolves the authenticated actor from an HTTP request, and
the application's [authorization policies](authorization.md). Register tools
and resources before calling `mount(router, "/mcp")` in your route setup.
Mounting takes a snapshot of the registrations.

This preview serves stateless JSON-RPC over HTTP POST. Configure the client
for Streamable HTTP without a standalone GET stream. At the mounted path,
GET and DELETE return HTTP 405. POST requests with an `Origin` header return
403, and POST requests without a resolved actor return 401. Use an
application-managed credential for each client and HTTPS outside loopback.

## Register a tool {#tools}

Use `tool` for a named operation with arguments, such as looking up a SKU.
Register a `McpSchema.Tool` with an input schema, a Java input type, an
ability, a policy resource, and a handler. The MCP server validates the
schema and the endpoint binds the arguments to your Java type. The handler
receives that value and the authenticated actor and returns a
`McpSchema.CallToolResult`.

See `InventoryDemo.routes` in the [sample source][demo] for the
`check_stock` registration and its `StockInput` record. Follow the
[local walkthrough](ai-agents.md#local-walkthrough) to discover and call
the tool with a Java MCP client and verify its returned stock count.

## Register a resource {#resources}

Use `resource` for readable content identified by an absolute URI.
Register a `McpSchema.Resource` with its URI and metadata, an ability,
a policy resource, and a handler that receives the actor and returns a
`McpSchema.ReadResourceResult`. For a working fixture, see
`McpEndpointTest.start` and `readsAnAuthorizedResourceAsTheAuthenticatedActor`
in the [endpoint tests][test]. The fixture exposes a plain-text guide and
checks that the owner reads `Guide for owner`.

Policies filter `tools/list` and `resources/list` for each actor. The endpoint
also checks permission on direct calls and reads. Test discovery and direct
access with both allowed and denied actors. The endpoint tests cover those
paths as well as schema violations and missing authentication.

[revision]: https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd
[endpoint]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/mcp/src/main/java/io/github/acwilan/laravel4j/mcp/McpEndpoint.java
[test]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/mcp/src/test/java/io/github/acwilan/laravel4j/mcp/McpEndpointTest.java
[demo]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/ai-agent-mcp/src/main/java/example/agent/InventoryDemo.java
