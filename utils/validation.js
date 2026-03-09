export function validateConfig(config) {
    if (!config || typeof config !== 'object') {
        throw new Error("orbit-storage: Missing or invalid configuration object.");
    }

    if (!config.driver) {
        throw new Error("orbit-storage: Missing required configuration property 'driver'.");
    }
}

export function validatePath(path) {
    if (!path || typeof path !== 'string' || path.trim() === '') {
        throw new Error("orbit-storage: Path must be a non-empty string.");
    }
}
