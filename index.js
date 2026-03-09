/**
 * 🪐 Orbit-Storage - Unified Storage Abstraction for TitanPL
 * 
 * Part of the Orbit HTTP Community Ecosystem.
 * Provides a synchronous, driver-based interface for seamlessly switching between
 * local filesystem storage and cloud providers like Amazon S3 or Cloudflare R2.
 *
 * @license MIT
 * @author Orbit HTTP Community
 */
import "@titanpl/node/globals";
import {registerExtension} from "./utils/registerExtension.js"
import { validateConfig, validatePath } from "./utils/validation.js";
import { createLocalDriver } from "./drivers/local.js";
import { createS3Driver } from "./drivers/s3.js";
import { createR2Driver } from "./drivers/r2.js";

class Storage {
    create(config) {
        validateConfig(config);

        let driver;

        switch (config.driver) {
            case "local":
                driver = createLocalDriver(config);
                break;
            case "s3":
                driver = createS3Driver(config);
                break;
            case "r2":
                driver = createR2Driver(config);
                break;
            default:
                throw new Error(`orbit-storage: Invalid driver '${config.driver}'. Supported drivers are 'local', 's3', 'r2'.`);
        }

        return {
            put(path, data) {
                validatePath(path);
                if (data === undefined || data === null) {
                    throw new Error("orbit-storage: Missing data to write.");
                }
                return driver.put(path, data);
            },
            get(path) {
                validatePath(path);
                return driver.get(path);
            },
            delete(path) {
                validatePath(path);
                return driver.delete(path);
            },
            exists(path) {
                validatePath(path);
                return driver.exists(path);
            }
        };
    }
}


registerExtension("orbit-storage", Storage)
export default new Storage();