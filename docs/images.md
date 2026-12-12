---
slug: /images
---

# Images

**Preview · [framework commit `27ba2d7`](https://github.com/acwilan/laravel4j/commit/27ba2d7428c92ebaf3ede747622b8796b66a88dd)**

## Make a thumbnail from a stored image {#make-a-thumbnail}

The `io.github.acwilan.laravel4j:laravel4j-storage` module includes `Images`, which uses Java Image I/O. Use `Images.read(bytes)` with validated upload bytes or `Images.read(disk, key)` to read an existing file. Decode before writing the derivative and store the PNG bytes under a server-generated key with content type `image/png`.

In `fitsJpegFromStorageAndWritesPng` in [ImagesTest](https://github.com/acwilan/laravel4j/blob/27ba2d7428c92ebaf3ede747622b8796b66a88dd/storage/src/test/java/io/github/acwilan/laravel4j/storage/ImagesTest.java), a 60 × 30 source JPEG becomes a 20 × 10 PNG:

```java
byte[] png = Images.read(disk, "photo.jpg").fit(20, 20).png();
```

`fit` preserves aspect ratio and only shrinks. Use `cover(width, height)` to center-crop and scale to exact dimensions. Decode accepts JPEG and PNG, reads one frame, and ignores orientation metadata. The encoded input limit is 8 MiB. Source images and transform boxes allow up to 4,096 pixels per side and 8,000,000 total pixels.

Apply the HTTP [request and upload limits](./requests.md) before decoding. Handle a failed decode separately from a failed derivative write so the handler can report invalid content or a backend failure as appropriate. The image fixture checks invalid formats, size limits, and alpha preservation without an image server.
