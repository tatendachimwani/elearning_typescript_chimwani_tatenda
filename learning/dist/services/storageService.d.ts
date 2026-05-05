type StorageMap = {
    users: any[];
    courses: any[];
    posts: any[];
    testimonials: any[];
};
export declare class StorageService {
    static get<K extends keyof StorageMap>(key: K): StorageMap[K];
    static set<K extends keyof StorageMap>(key: K, value: StorageMap[K]): void;
}
export {};
//# sourceMappingURL=storageService.d.ts.map