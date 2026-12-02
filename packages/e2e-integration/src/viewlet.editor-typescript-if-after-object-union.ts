export const name = 'viewlet.editor-typescript-if-after-object-union'

export const test = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Settings,
  Workspace,
}): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/search.ts`
  await FileSystem.writeFile(
    filePath,
    `const search = (fn: () => readonly string[]) => {
  let response: readonly string[] | { readonly results: readonly string[] }
  if (fn) {
    response = fn()
  } else {
    response = { results: [] }
  }
  if (Array.isArray(response)) {
    return response
  }
  return []
}
`
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(Locator('.Token.KeywordControl', { hasText: 'if' })).toHaveCount(
    2
  )
}
