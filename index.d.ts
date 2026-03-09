/**
 * 🪐 Orbit-Storage Storage
 * 
 * Unified, production-ready storage abstraction for the TitanPL Gravity Runtime.
 * Part of the Orbit HTTP Community Ecosystem.
 *
 * Orbit-Storage provides a high-level, synchronous API for interacting with various storage
 * backends including the local filesystem, Amazon S3, and Cloudflare R2.
 * 
 * @license MIT
 * @author Orbit HTTP Community
 * @see https://titanpl.io
 */

/**
 * Configuration for the Orbit-Storage Local Disk Driver.
 * This driver uses Titan's native `fs` APIs for high-performance I/O.
 */
export interface LocalDriverConfig {
    /**
     * Use the 'local' filesystem driver.
     */
    driver: "local";

    /**
     * The base directory where Orbit-Storage will store files.
     * Paths are resolved relative to your Titan project root.
     * 
     * @example "uploads"
     * @example "storage/avatars"
     */
    dir: string;
}

/**
 * Configuration for Orbit-Storage Cloud Drivers (S3 or Cloudflare R2).
 * Operates using secure Presigned URLs to maintain a zero-dependency footprint.
 */
export interface CloudDriverConfig {
    /**
     * The cloud provider to use.
     */
    driver: "s3" | "r2";
}

/**
 * Unified configuration type for initializing an Orbit-Storage storage instance.
 */
export type StorageConfig = LocalDriverConfig | CloudDriverConfig;

/**
 * A standardized Orbit-Storage Storage Instance.
 * Consistent API regardless of whether you are writing to a local disk or the cloud.
 */
export interface StorageInstance {
    /**
     * Persist data to storage.
     * 
     * For 'local', the path is relative to your configured directory.
     * For 'S3/R2', the path must be a valid Presigned PUT URL.
     * 
     * @param path File path or Presigned URL.
     * @param data Content to store (String or compatible data).
     * @returns Metadata about the operation, including the final resolution path.
     * 
     * @example disk.put("users/1.json", '{"active": true}');
     */
    put(path: string, data: any): { path: string };

    /**
     * Retrieve data from storage.
     * 
     * For 'local', reads from the filesystem.
     * For 'S3/R2', performs an HTTP GET on the provided Presigned URL.
     * 
     * @param path File path or Presigned GET URL.
     * @returns The raw file content as a string.
     * @throws Error if the path is invalid or the file does not exist.
     * 
     * @example const config = disk.get("settings.json");
     */
    get(path: string): string;

    /**
     * Permanently remove a file from storage.
     * 
     * @param path File path or Presigned DELETE URL.
     * 
     * @example disk.delete("tmp/cache.log");
     */
    delete(path: string): void;

    /**
     * Check if a resource exists in storage.
     * 
     * Uses native `fs.exists` for local disk and `HEAD` requests for cloud providers.
     * 
     * @param path File path or Presigned URL.
     * @returns `true` if the resource exists, `false` otherwise.
     * 
     * @example if (disk.exists("icon.png")) { ... }
     */
    exists(path: string): boolean;
}

/**
 * The core Orbit-Storage Storage Factory.
 * 
 * Use this to create unified storage instances that comply with TitanPL's 
 * synchronous execution model and performance constraints.
 */
export interface OrbitStorage {
    /**
     * Creates a new Orbit-Storage Storage instance with the specified driver and configuration.
     * 
     * @param config The driver configuration (local, s3, or r2).
     * @returns A ready-to-use StorageInstance.
     * 
     * @example
     * import storage from "orbit-storage";
     * const disk = storage.create({ driver: "local", dir: "media" });
     */
    create(config: StorageConfig): StorageInstance;
}

/**
 * Default export for the Orbit-Storage Storage library.
 */
declare const storage: OrbitStorage;
export default storage;
