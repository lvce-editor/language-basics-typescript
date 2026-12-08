type CacheHeaders = Readonly<Record<string, string>> | Readonly<Headers> | readonly (readonly [string, string])[];
type CacheRequest = string | Readonly<URL> | Readonly<Request>;
export interface CacheStorageItem {
  readonly body: ArrayBuffer;
  readonly headers: Readonly<Record<string, string>>;
  readonly status: number;
  readonly statusText: string;
}
export interface CacheStorageJsonItem {
  readonly value: unknown;
}
export type CacheStorageWriteResult = {
  readonly success: true;
} | {
  readonly success: false;
  readonly errorCode: 'CACHE_STORAGE_WRITE_FAILED';
  readonly errorMessage: string;
};
type DatabaseKey = string | number | Readonly<Date> | Readonly<ArrayBuffer> | readonly DatabaseKey[];
export declare const getCacheStorageItem: (request: CacheRequest, cacheName?: string, bucketName?: string, bucketOptions?: Readonly<StorageBucketOptions>) => Promise<CacheStorageItem | null>;
export declare const getCacheStorageJsonItem: (request: CacheRequest, cacheName?: string, bucketName?: string, bucketOptions?: Readonly<StorageBucketOptions>) => Promise<CacheStorageJsonItem | null>;
export declare const removeCacheStorageItem: (request: CacheRequest, cacheName?: string, bucketName?: string, bucketOptions?: Readonly<StorageBucketOptions>) => Promise<boolean>;
export declare const setCacheStorageItem: (request: CacheRequest, value: BodyInit, cacheName?: string, headers?: Readonly<CacheHeaders>, bucketName?: string, bucketOptions?: Readonly<StorageBucketOptions>) => Promise<CacheStorageWriteResult>;
export declare const addIndexedDbFileHandle: (key: DatabaseKey, handle: unknown, databaseName?: string) => Promise<void>;
export declare const getIndexedDbFileHandle: (key: DatabaseKey, databaseName?: string) => Promise<unknown>;
export declare const readFile: (name: string) => Promise<string>;
export declare const removeFile: (name: string) => Promise<void>;
export {};
