---
slug: /queries
---

# Typed queries

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

## Select typed fields {#typed-fields}

Build queries with the jOOQ `DSLContext` from
[your database connection](database-connections.md). Declare fields with
their Java types, for example `Field<Integer>` for stock and
`Field<String>` for a SKU. jOOQ uses those types in predicates, projections,
and record mappings. Supply values through jOOQ predicates and use
application-defined identifiers for tables, fields, and sort columns.

In [`Orders.java`, `lines`][orders], the database sample selects five
typed fields and calls `fetch(mapping(OrderLine::new))` to return Java
records. Keep the select list in constructor order. Manually declared
fields still depend on matching column names and types in the deployed
schema. Build and query against the actual engine after every schema change.

For a page of results, give the query an explicit order with a unique
tie-breaker, apply the engine's pagination syntax, and map only the
selected columns. See [relationships](relationships.md) for joins and
[API resources](api-resources.md) for the response shape.

[orders]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/database/src/main/java/example/database/Orders.java
