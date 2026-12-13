---
slug: /hashing
---

# Password hashing

**Preview · [framework commit `36e3809`](https://github.com/acwilan/laravel4j/commit/36e38095e0b6dd4eff305f9cee8780077f360d18)**

## Store and check passwords {#store-and-check-passwords}

Use `PasswordHasher.hash(char[])` to produce the value for a single text
column. It includes a fresh random salt and uses PBKDF2-HMAC-SHA256 with
600,000 iterations at this revision. Give the original password to
`PasswordHasher.verify(char[], String)` at sign-in. It derives a hash
from the stored salt and compares the bytes. Treat `false` as invalid
credentials, including when the stored value is missing or malformed.
Clear password arrays when your application has finished using them.

The [hasher tests](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/test/java/io/github/acwilan/laravel4j/core/PasswordHasherTest.java) verify that two hashes
for the same password differ, the correct password matches, and an
incorrect password or malformed hash fails. [SessionAuth](https://github.com/acwilan/laravel4j/blob/36e38095e0b6dd4eff305f9cee8780077f360d18/core/src/main/java/io/github/acwilan/laravel4j/core/SessionAuth.java)
uses the hasher for registration and sign-in. Use [encryption](encryption.md)
for values your application needs to recover in plaintext.
