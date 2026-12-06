export type Task<T = void> = () => (Promise<T> | T)
const after = 1
