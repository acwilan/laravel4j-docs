---
slug: /processes
---

# Child processes

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Run a program and inspect its result {#run-a-program}

Use `Processes.run(command, timeout)` with the executable and each argument
as separate list entries. The executable must be available on the JVM host.
The helper starts a direct OS child with the JVM's environment and working
directory, closes stdin, and waits up to the specified positive timeout.
Use a fixed executable and validate arguments against the program's accepted
inputs. Shell operators require an explicitly invoked shell.

Check `result.successful()` or `exitCode()` before using the output. Nonzero
exit status is a normal result with separate UTF-8 `stdout()` and `stderr()`.
Output is written to temporary files and read into memory, so use it for
bounded output. Start or I/O errors propagate as `IOException`.

Timeout or interruption raises `TimeoutException` or `InterruptedException`
and terminates and reaps the direct child. Programs that spawn descendants
need their own process-tree supervision. A repeated call starts a fresh
process. The [process fixture][fixture] exercises exit status, stream capture,
and timeout cleanup.

[fixture]: https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/core/src/test/java/io/github/acwilan/laravel4j/core/ProcessesTest.java
