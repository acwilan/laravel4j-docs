---
slug: /assets
---

# Asset packaging

**Preview · [framework commit `27ba2d7`][revision]**

## Build Vite assets into the application JAR {#package-assets}

With Java 25 and Node.js 24, use the
[authenticated Inertia sample][auth] to build a Java app and its
frontend together. Run these from the sample directory after
installing the pinned framework.

```sh
npm ci
npm run build
./mvnw -B -ntp package
```

The [Tasks Vite configuration][vite] illustrates the same packaging
layout. Vite writes its hashed outputs to `target/classes/web/assets`
and the manifest to `target/classes/web/.vite/manifest.json`.
Maven packages those files under `web/` on the classpath. Run the
frontend build again if you clean `target/` before packaging.

In [`Main.main`][reading] the Java app loads the entry point and mounts
the asset route before starting the server.

```java
var assets = ViteAssets.load(Main.class.getClassLoader(), "web", "frontend/main.tsx");
var router = new Router();
assets.mount(router);
```

The reader expects a manifest at the specified resource root and an
entry matching the source key. An absent manifest or entry fails
startup. The mounted route serves built files at `/assets/{file}`
with an immutable cache header. A missing asset returns 404.

## Reference built files from a page {#reference-assets}

`Inertia` uses the manifest to build its entry script and stylesheet
tags and to version page responses. To resolve an asset explicitly in
Java, pass its manifest key to `assets.url(source)`. For a FreeMarker
view, supply `assets` when constructing `Views` to make the
`viteAsset` helper available. The Tasks [`about.ftlh` template][about]
uses `viteAsset("frontend/about.css")` to link to its hashed CSS.

See [`ViteAssetsTest`][assetTest] for manifest URL resolution and invalid
entries. The authenticated Inertia sample exercises asset serving from
the packaged JAR in Chromium.

[revision]: https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd
[reading]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/authenticated-inertia/src/main/java/example/inertia/Main.java
[auth]: https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/authenticated-inertia/README.md
[vite]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/vite.config.ts
[assetTest]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/inertia/src/test/java/io/github/acwilan/laravel4j/inertia/ViteAssetsTest.java
[about]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/cli/src/main/resources/starter/src/main/resources/views/about.ftlh
