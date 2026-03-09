import { fs, path as pathUtil } from "@titanpl/native";
import { normalizePath } from "../utils/path.js";

export function createLocalDriver(config) {
    if (!config.dir) {
        throw new Error("orbit-storage: Missing required configuration property 'dir' in local driver.");
    }

    // Ensure base directory exists
    // The path should be relative to project root according to TitanPL docs
    const baseDir = config.dir;

    // Basic mkdir -p equivalent for TitanPL
    if (!fs.exists(baseDir)) {
        try {
            fs.mkdir(baseDir);
        } catch (e) {
            // Might exist or fail due to recursive dir not existing if mkDir isn't recursive, 
            // but docs say fs.mkdir(path) creates directory (recursive).
        }
    }

    return {
        put(path, data) {
            const targetPath = normalizePath(baseDir, path);
            const targetDir = pathUtil.dirname(targetPath);

            if (!fs.exists(targetDir)) {
                fs.mkdir(targetDir);
            }

            fs.writeFile(targetPath, data);

            // Normalize slashes for the returned path
            return { path: targetPath.replace(/\\/g, '/') };
        },
        get(path) {
            const targetPath = normalizePath(baseDir, path);
            if (!fs.exists(targetPath)) {
                throw new Error(`orbit-storage: File not found '${path}'`);
            }
            return fs.readFile(targetPath);
        },
        delete(path) {
            const targetPath = normalizePath(baseDir, path);
            if (fs.exists(targetPath)) {
                fs.remove(targetPath);
            }
        },
        exists(path) {
            const targetPath = normalizePath(baseDir, path);
            return fs.exists(targetPath);
        }
    };
}
