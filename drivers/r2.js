import { createS3Driver } from "./s3.js";

// Cloudflare R2 is entirely S3-API compatible and uses identical presigned URLs.
// Using the same driver class saves overhead and keeps the library small.
export function createR2Driver(config) {
    return createS3Driver(config);
}
