export const name = 'viewlet.editor-typescript-new-array-spread'

export const test = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Settings,
  Workspace,
}): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/new-array-spread.ts`
  await FileSystem.writeFile(
    filePath,
    `const depths = [...new Set(visibleWorkers.map((worker) => worker.depth).filter((depth) => depth > 1))]
const property = object.new
`
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(Locator('.Token.KeywordNew')).toHaveText('new')
  await expect(Locator('.Token.Class', { hasText: 'Set' })).toHaveText('Set')
  await expect(Locator('.Token.VariableName', { hasText: 'new' })).toHaveText(
    'new'
  )
}
