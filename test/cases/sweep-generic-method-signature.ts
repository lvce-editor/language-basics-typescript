interface IStorage {
  get<T>(key: string, defaultValue: T): T
  set(key: string, value: unknown): void
}
function identity<const T>(value: T): T {
  return value
}
