import http from "orbit-http";

class CloudDriver {
    constructor(config) {
        this.config = config;
    }

    put(url, data) {
        // Assume url is the presigned PUT URL
        // orbit-http allows put with data
        // For file blobs or text, data passes through
        const res = http.put(url, data);
        if (!res.ok) {
            throw new Error(`orbit-storage: HTTP PUT failed with status ${res.status}`);
        }
        return { path: url };
    }

    get(url) {
        const res = http.get(url);
        if (!res.ok) {
            if (res.status === 404) {
                throw new Error(`orbit-storage: File not found '${url}'`);
            }
            throw new Error(`orbit-storage: HTTP GET failed with status ${res.status}`);
        }
        return res.data;
    }

    delete(url) {
        const res = http.delete(url);
        if (!res.ok) {
            if (res.status !== 404) {
                throw new Error(`orbit-storage: HTTP DELETE failed with status ${res.status}`);
            }
        }
    }

    exists(url) {
        // Orbit-http allows explicit HEAD requests
        const res = http.request({
            method: "HEAD",
            url: url
        });

        if (res.ok) {
            return true;
        }

        if (res.status === 404) {
            return false;
        }

        throw new Error(`orbit-storage: HTTP HEAD failed with status ${res.status}`);
    }
}

export function createS3Driver(config) {
    return new CloudDriver(config);
}
