# Routing

## Register a route

Register handlers at startup. A route combines an HTTP method, a path, and a
handler that receives the request and returns a response.

```java
var router = new Router();
router.get("/health", request -> Response.json(200, Map.of("status", "ok")));
```

## Organize routes

Group endpoints that share a URL prefix. Keep routing near the application entry
point so you can see which handlers and middleware apply to each endpoint.
Handlers can receive application services through ordinary constructors.
