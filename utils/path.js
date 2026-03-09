import { path as pathUtil } from "@titanpl/native";

export function normalizePath(basePath, filePath) {
    if (!filePath || typeof filePath !== 'string') {
        throw new Error("orbit-storage: Invalid path.");
    }

    if (filePath.includes('\0')) {
        throw new Error("orbit-storage: Invalid path containing null bytes.");
    }

    // Resolve paths to absolute locations based on the project root
    const resolvedBase = pathUtil.resolve(basePath);
    const resolvedTarget = pathUtil.resolve(basePath, filePath);

    // Normalize slashes to unify matching on any OS runtime
    const normBase = resolvedBase.replace(/\\/g, '/');
    let baseWithSlash = normBase;
    if (!baseWithSlash.endsWith('/')) {
        baseWithSlash += '/';
    }

    const normTarget = resolvedTarget.replace(/\\/g, '/');

    // Strict path traversal block
    if (normTarget !== normBase && !normTarget.startsWith(baseWithSlash)) {
        throw new Error(`orbit-storage: Path traversal attempt prevented. Attempted to access outside of configured base directory.`);
    }

    return resolvedTarget;
}
