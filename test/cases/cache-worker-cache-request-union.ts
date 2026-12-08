export interface StorageBucketOptions {
  readonly expires?: number
  readonly quota?: number
}

interface WorkerStorageBuckets {
  open: (bucketName: string, options: StorageBucketOptions) => Promise<{ caches: CacheStorage }>
}

interface WorkerNavigatorWithStorageBuckets extends Navigator {
  storageBuckets?: WorkerStorageBuckets
}

type CacheHeaders = Readonly<Record<string, string>> | Readonly<Headers> | readonly (readonly [string, string])[]
type CacheRequest = string | Readonly<URL> | Readonly<Request>

export interface CacheStorageItem {
  readonly body: ArrayBuffer
  readonly headers: Readonly<Record<string, string>>
  readonly status: number
  readonly statusText: string
}

export type CacheStorageWriteResult =
  { readonly success: true } | { readonly success: false; readonly errorCode: 'CACHE_STORAGE_WRITE_FAILED'; readonly errorMessage: string }

const getCache = async (cacheName: string, bucketName: string, bucketOptions: Readonly<StorageBucketOptions>): Promise<Cache> => {
  if (bucketName) {
    if (typeof navigator === 'undefined') {
      throw new Error('Storage Buckets are not available in this context')
    }
    const { storageBuckets } = navigator as WorkerNavigatorWithStorageBuckets
    if (!storageBuckets) {
      throw new Error('Storage Buckets are not available in this context')
    }
    const bucket = await storageBuckets.open(bucketName, bucketOptions)
    return bucket.caches.open(cacheName)
  }
  if (typeof caches === 'undefined') {
    throw new Error('Cache Storage is not available in this context')
  }
  return caches.open(cacheName)
}
