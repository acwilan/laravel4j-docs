---
slug: /hashing
---

# Password hashing

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Store and check passwords {#store-and-check-passwords}

Use `PasswordHasher.hash(char[])` to produce the value for a single text
column. It includes a fresh random salt and uses PBKDF2-HMAC-SHA256 with
600,000 iterations at this revision. Give the original password to
`PasswordHasher.verify(char[], String)` at sign-in. It derives a hash
from the stored salt and compares the bytes. Treat `false` as invalid
credentials, including when the stored value is missing or malformed.
Clear password arrays when your application has finished using them.

The [hasher tests](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/core/src/test/java/io/github/acwilan/laravel4j/core/PasswordHasherTest.java) verify that two hashes
for the same password differ, the correct password matches, and an
incorrect password or malformed hash fails. [SessionAuth](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/core/src/main/java/io/github/acwilan/laravel4j/core/SessionAuth.java)
uses the hasher for registration and sign-in. Use [encryption](encryption.md)
for values your application needs to recover in plaintext.
