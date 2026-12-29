export const name = 'viewlet.editor-typescript-number-array-default-parameter'

export const test = async ({ expect, FileSystem, Locator, Main, Settings, Workspace }): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/DomMatrix.ts`
  await FileSystem.writeFile(
    filePath,
    `export const create = (init: readonly number[] = [1, 0, 0, 1, 0, 0]): DOMMatrixReadOnly => {
  return new DOMMatrixReadOnly([...init])
}

export const scale = (value: number, factor: number): DOMMatrixReadOnly => {
  return create([value * factor])
}
`
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(Locator('.Token.TypePrimitive', { hasText: 'number' })).toHaveCount(3)
}
