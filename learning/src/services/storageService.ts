type StorageMap = {
  users: any[];
  courses: any[];
  posts: any[];
  testimonials: any[];
};

export class StorageService {
  static get<K extends keyof StorageMap>(key: K): StorageMap[K] {
    const data = localStorage.getItem(key);

    return data
      ? (JSON.parse(data) as StorageMap[K])
      : ([] as StorageMap[K]);
  }

  static set<K extends keyof StorageMap>(key: K, value: StorageMap[K]) {
    localStorage.setItem(key, JSON.stringify(value));
  }
}