export class StorageService {
    static get(key) {
        const data = localStorage.getItem(key);
        return data
            ? JSON.parse(data)
            : [];
    }
    static set(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }
}
//# sourceMappingURL=storageService.js.map