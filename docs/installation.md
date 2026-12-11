# Installation

## Requirements

Use Java 25. The generated project includes the Maven wrapper. The API starter
has no database requirement. The Tasks starter also uses Node.js 24 with npm and
PostgreSQL 18.

## Run the API starter

Download the CLI JAR from the [framework releases](https://github.com/acwilan/laravel4j/releases)
and replace the placeholder below with the downloaded filename.

```sh
java -jar laravel4j-cli-VERSION.jar new demo-api --starter api
cd demo-api
./mvnw verify
java -jar target/demo-api.jar
```

Open `http://127.0.0.1:8080/api/status` to check the JSON response. On Windows,
use `mvnw.cmd` for the Maven wrapper command.
