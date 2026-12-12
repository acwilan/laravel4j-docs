---
slug: /encryption
---

# Encryption

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Configure keys and store ciphertext {#configure-keys}

Create `Encrypter.from(environment)` with `APP_KEY` set to a Base64
encoding of 32 random bytes from your secret store. Use `encrypt` on a
string before writing it to storage and `decrypt` after reading it.
[Encrypter](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/core/src/main/java/io/github/acwilan/laravel4j/core/Encrypter.java) uses AES-256-GCM with a fresh nonce
and returns a versioned string. A malformed ciphertext, a changed
authentication tag, or a missing matching key yields
`IllegalArgumentException`. Handle it as unreadable data and keep
plaintext and keys out of logs.

## Rotate an application key {#rotate-keys}

Set the new key as `APP_KEY` and keep the old key in the comma-separated
`APP_PREVIOUS_KEYS`. New writes use the active key. Reads try the active
key and then the retained keys. Re-encrypt values that you still need
before removing their old keys. The [encryption tests](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/core/src/test/java/io/github/acwilan/laravel4j/core/EncrypterTest.java)
exercise decrypting an old value during rotation and rejecting a
tampered value. Store user passwords with [hashing](hashing.md).
