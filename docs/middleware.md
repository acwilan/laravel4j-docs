# Middleware

## Before and after the handler

Middleware wraps route handling. A middleware can return a response immediately,
or call the next handler and process its response before returning it.

## Choose a scope

Apply a concern to the routes that need it. For example, attach session checks
to a group of account pages and keep a public health endpoint independent.
