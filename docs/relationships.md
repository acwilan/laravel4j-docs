---
slug: /relationships
---

# Relationships

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Load related rows explicitly {#load-related-rows}

Define relationships in the schema using foreign keys and express how to
load them with jOOQ joins. In the database sample, an order has many lines
and each line points to one product. The
[migration][schema] requires an existing order and product for each line
and allows only one row per order and SKU.

[`Orders.java`, `lines`][orders] joins orders to lines on the order
reference, then lines to products on SKU. It returns one projection per
line in order-reference and SKU order. The inner joins leave orders without
lines out of this result. Use a left join with nullable fields when an order
with no lines belongs in the result. When paging orders with nested lines,
page the parent IDs first and load their lines in one query so each order
appears in full and you avoid one query per order.

Run `list` after migrating and seeding the [database sample][sample].
It returns a line for `seed-order` with product `Pencil (PENCIL)`,
quantity 1, and current stock 5.

[schema]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/database/src/main/resources/db/migration/V1__create_order_tables.sql
[orders]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/database/src/main/java/example/database/Orders.java
[sample]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/database/README.md
