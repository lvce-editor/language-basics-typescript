export const name = 'viewlet.editor-typescript-template-literal-type-union'

export const test = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Settings,
  Workspace,
}): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/network.ts`
  await FileSystem.writeFile(
    filePath,
    `export type AppResourcePath =
  | \`a\${string}\`
  | \`b\${string}\`
const after = 1
`
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(
    Locator('.Token.Type', { hasText: 'AppResourcePath' })
  ).toHaveText('AppResourcePath')
  await expect(Locator('.Token.Keyword', { hasText: 'const' })).toHaveText(
    'const'
  )
  await expect(Locator('.Token.VariableName', { hasText: 'after' })).toHaveText(
    'after'
  )
  await expect(Locator('.Token.Text')).toHaveCount(0)
}
