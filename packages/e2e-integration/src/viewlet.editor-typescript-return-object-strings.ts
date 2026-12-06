export const name = 'viewlet.editor-typescript-return-object-strings'

export const test = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Settings,
  Workspace,
}): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/serializer.ts`
  await FileSystem.writeFile(
    filePath,
    `function toJSON() {
  return { "id": this.id, "label": this.label, 0: 1 }
}
const after = 1
`
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(Locator('.Token.String', { hasText: 'id' })).toHaveText('id')
  await expect(Locator('.Token.String', { hasText: 'label' })).toHaveText(
    'label'
  )
  await expect(Locator('.Token.VariableName', { hasText: 'after' })).toHaveText(
    'after'
  )
  await expect(Locator('.Token.Text')).toHaveCount(0)
}
