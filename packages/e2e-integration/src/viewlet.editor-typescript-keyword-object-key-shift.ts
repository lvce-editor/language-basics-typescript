export const name = 'viewlet.editor-typescript-keyword-object-key-shift'

export const test = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Settings,
  Workspace,
}): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/modifiers.ts`
  await FileSystem.writeFile(
    filePath,
    `const Modifiers = {
  class: 1 << 13,
  interface: 1 << 14,
  enum: 1 << 16,
  import: 1 << 18,
} as const
const after = 1
`
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(
    Locator('.Token.VariableName', { hasText: 'import' })
  ).toHaveText('import')
  await expect(Locator('.Token.Numeric', { hasText: '18' })).toHaveText('18')
  await expect(
    Locator('.Token.VariableName', { hasText: 'interface' })
  ).toHaveText('interface')
  await expect(Locator('.Token.VariableName', { hasText: 'after' })).toHaveText(
    'after'
  )
  await expect(Locator('.Token.Text')).toHaveCount(0)
}
