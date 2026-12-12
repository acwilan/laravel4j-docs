---
slug: /storage
---

# File storage

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Store and retrieve an attachment {#store-an-attachment}

Add `io.github.acwilan.laravel4j:laravel4j-storage` at the same framework version as core. Create a `FileStorage` at startup and inject it into the service that owns attachments. With `LocalStorage`, supply a writable application directory outside the public asset tree. Decide how to persist and back up that directory, and use shared storage if requests on multiple hosts need the same files.

After validating the upload, generate a key on the server and store that key alongside the owning record. A key is a slash-separated name such as `reports/quarterly.pdf`. Each segment starts with an ASCII letter, digit, underscore, or hyphen. Subsequent characters may include dots, and a segment cannot end in a dot. The limits are 255 characters per segment and 1,024 per key.

`put(key, bytes, contentType)` creates or replaces the file. Local storage writes bytes and S3 also stores a supplied content type. Authorize the owning record before opening its key and close the returned stream with try-with-resources. Translate `NoSuchFileException` to your missing-file response where appropriate. Deletion is safe to repeat. See `storesReplacesAndDeletesAnUpload` in [LocalStorageTest](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/storage/src/test/java/io/github/acwilan/laravel4j/storage/LocalStorageTest.java).

The [sample's `NoteApplication.create`](https://github.com/acwilan/laravel4j-samples/blob/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/application-services/src/main/java/example/services/NoteApplication.java) writes the validated note using its generated ID:

```java
storage.put(fileKey(id), note.content().getBytes(UTF_8), "text/plain; charset=utf-8");
```

## Use an S3 bucket {#use-an-s3-bucket}

Supply a synchronous AWS SDK `S3Client` and an existing bucket name to `S3Storage`. Your deployment supplies the region, credentials, and bucket permissions. For compatible services, also configure the endpoint and enable path-style addressing if required. Give the app access to the keys it owns and close the shared SDK client at shutdown. SDK errors other than a missing object can propagate to your application.

The [S3StorageTest](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/storage/src/test/java/io/github/acwilan/laravel4j/storage/S3StorageTest.java) fixture uses a loopback endpoint. Run the [application services sample](https://github.com/acwilan/laravel4j-samples/tree/29d5ee88810aa6bb693c340ab080dd6b10814229c45f5ccee475ff9711f27ce1/samples/application-services#verify-and-clean-up) with `bash verify.sh` to check local file contents, cached summaries, and fake notification delivery. See [Images](./images.md) for upload derivatives.
