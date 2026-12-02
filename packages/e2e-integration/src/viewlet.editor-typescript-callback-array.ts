export const name = 'viewlet.editor-typescript-callback-array'

export const test = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Settings,
  Workspace,
}): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/callbacks.ts`
  await FileSystem.writeFile(
    filePath,
    `const callbacks: (() => void)[] = []

export const waitUntilVisible = (): Promise<void> => {
  const { promise, resolve } = Promise.withResolvers<void>()
  callbacks.push(resolve)
  return promise
}

export const notifyVisible = (): void => {
  const pendingCallbacks = [...callbacks]
  callbacks.length = 0
  for (const callback of pendingCallbacks) {
    callback()
  }
}
`
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(
    Locator('.Token.Function', { hasText: 'waitUntilVisible' })
  ).toHaveText('waitUntilVisible')
  await expect(
    Locator('.Token.KeywordImport', { hasText: 'export' })
  ).toHaveCount(2)
  await expect(
    Locator('.Token.TypePrimitive', { hasText: 'void' })
  ).toHaveCount(4)
}
