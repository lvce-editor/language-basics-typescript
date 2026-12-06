export const memoizeLast = <A, T>(fn: (args: A) => T): ((args: A) => T) => {
  let last: { arg: A; result: T } | undefined
  return (arg) => fn(arg)
}
