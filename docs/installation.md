---
slug: /installation
---

# Installation

**Preview · [framework commit `36e3809`][revision]**

Build the launcher and Maven artifacts from the pinned checkout, then generate
and run a JSON API. The API needs Git, JDK 25, and network access for Maven
downloads. For frontend and database requirements, see [Starter kits](starter-kits.md).

## Build the preview launcher {#preview-launcher}

Run these commands in a POSIX shell. Make sure both `java -version` and
`./mvnw -v` report Java 25. If they disagree, point `JAVA_HOME` to JDK 25
and put that JDK’s `bin` directory first on `PATH`. On Windows, use
`mvnw.cmd` for Maven Wrapper commands.

```sh
git clone https://github.com/acwilan/laravel4j.git
cd laravel4j
git checkout --detach 36e38095e0b6dd4eff305f9cee8780077f360d18
java -version
./mvnw -v
./mvnw install
launcher="$(pwd)/cli/target/laravel4j-cli.jar"
cd ..
```

The install puts `0.1.0-SNAPSHOT` framework artifacts in your local Maven
repository. Use that same Maven repository when building the generated app.
For parallel work on other preview revisions, use a dedicated Maven repository
and pass the same absolute `-Dmaven.repo.local` path to both builds.

## Generate and run an API {#run-api}

Run this from the parent directory of the framework checkout, with
`demo-api` available as a new directory name.

```sh
java -jar "$launcher" new demo-api --starter api
cd demo-api
./mvnw verify
java -jar target/demo-api.jar
```

In a second terminal, run `curl -fsS http://127.0.0.1:8080/api/status`.
Expect HTTP 200 with `{"status":"ok"}`. Press Ctrl+C in the server terminal
to stop it. If port 8080 is in use, set [`HTTP_PORT`](configuration.md#http)
and request that port instead. See the [API template README][api] for the
generated route location.

## Use published release artifacts {#tagged-release}

The published path is pending. GitHub has no framework release tag or launcher
asset, and Maven Central has no published `laravel4j-core` release metadata.
Use the preview steps above for this edition.

The [release workflow][release] publishes versioned Maven artifacts to Maven
Central and verifies them before attaching the launcher and its SHA-256
checksum to the matching GitHub release. Once those artifacts are available,
install the `laravel4j` wrapper to generate apps without naming the launcher
JAR.

```sh
# curl
curl -fsSL https://raw.githubusercontent.com/acwilan/laravel4j/main/install.sh | sh

# Homebrew
brew install https://raw.githubusercontent.com/acwilan/laravel4j/main/homebrew/laravel4j.rb
```

The wrapper downloads the verified launcher, checks its checksum, caches it,
and forwards the command to the JVM. Generate and run the API:

```sh
laravel4j new demo-api --starter api
cd demo-api
./mvnw verify
java -jar target/demo-api.jar
```

Pin the launcher version with `LARAVEL4J_VERSION`; without it the wrapper uses
the latest release. To download and run the launcher directly instead, retrieve
both assets from the same [GitHub release][releases] and verify the checksum
using the actual tag version without its leading `v`:

```sh
version=X.Y.Z
shasum -a 256 -c "laravel4j-cli-$version.jar.sha256"
java -jar "laravel4j-cli-$version.jar" new demo-api --starter api
```

Use a fresh Maven repository to confirm that a build resolves the published dependencies. See [Upgrades](upgrades.md)
if you already have an application.

[revision]: https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18
[api]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/cli/src/main/resources/starter/api/README.md
[release]: https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/.github/workflows/release.yml
[releases]: https://github.com/acwilan/laravel4j/releases
