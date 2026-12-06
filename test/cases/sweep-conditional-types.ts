type Unwrap<T> = T extends Promise<infer U> ? U : never
type Keys = keyof IConfiguration
type IsString<T> = T extends string ? 'yes' : 'no'
const value = 1
