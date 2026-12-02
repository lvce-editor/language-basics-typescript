export const name = 'viewlet.editor-typescript-generic-arrow-callback'

export const test = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Settings,
  Workspace,
}): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/optional.ts`
  await FileSystem.writeFile(
    filePath,
    `const getOptional = async <T>(callback: () => Promise<T>): Promise<T | undefined> => {
  try {
    return await callback()
  } catch {
    return undefined
  }
}
const next = true
`
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(Locator('.Token.Class', { hasText: 'Promise' })).toHaveCount(2)
  await expect(
    Locator('.Token.TypePrimitive', { hasText: 'undefined' })
  ).toHaveText('undefined')
  await expect(
    Locator('.Token.KeywordControl', { hasText: 'catch' })
  ).toHaveText('catch')
  await expect(
    Locator('.Token.LanguageConstant', { hasText: 'true' })
  ).toHaveText('true')
}
