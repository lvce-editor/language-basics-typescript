export const name = 'viewlet.editor-typescript-standard-library-declarations'

export const test = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Settings,
  Workspace,
}): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/lib.es5.d.ts`
  await FileSystem.writeFile(
    filePath,
    `interface ReadonlyArray<T> {
  concat(...items: (T | ConcatArray<T>)[]): T[];
  /** Returns the index of the first occurrence of a value in an array. */
  indexOf(searchElement: T, fromIndex?: number): number;
  sort(compareFn?: (a: T, b: T) => number): this;
  splice(start: number, deleteCount?: number): T[];
}
`
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(Locator('.Token.Type', { hasText: 'ConcatArray' })).toHaveText(
    'ConcatArray'
  )
  await expect(Locator('.Token.Comment', { hasText: '*/' })).toHaveCount(1)
  await expect(Locator('.Token.Function', { hasText: 'indexOf' })).toHaveText(
    'indexOf'
  )
  await expect(Locator('.Token.Function', { hasText: 'splice' })).toHaveText(
    'splice'
  )
}
