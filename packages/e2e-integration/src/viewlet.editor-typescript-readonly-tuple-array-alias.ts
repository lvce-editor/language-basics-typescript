export const name = 'viewlet.editor-typescript-readonly-tuple-array-alias'

export const test = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Settings,
  Workspace,
}): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/Cache.ts`
  await FileSystem.writeFile(
    filePath,
    `type CacheHeaders = Readonly<Record<string, string>> | Readonly<Headers> | readonly (readonly [string, string])[]
type CacheRequest = string | Readonly<URL> | Readonly<Request>
`
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(Locator('.Token.Type', { hasText: 'CacheRequest' })).toHaveText(
    'CacheRequest'
  )
}
