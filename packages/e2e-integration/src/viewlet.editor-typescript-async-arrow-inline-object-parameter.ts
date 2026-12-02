export const name =
  'viewlet.editor-typescript-async-arrow-inline-object-parameter'

export const test = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Settings,
  Workspace,
}): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/get-picks.ts`
  const source = `export const getPicks = async (
  searchValue: string,
  _args: readonly unknown[],
  { applicationId }: { applicationId?: string; assetDir: string; platform: number },
): Promise<readonly ProtoVisibleItem[]> => {
  const result = await getItems(applicationId)
  const items = Array.isArray(result) ? (result as readonly ChatQuickPickItem[]) : []
  return items.filter((item) => typeof item.id === 'string')
}
const next = true
`
  await FileSystem.writeFile(filePath, source)
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(Locator('.Token.Text')).toHaveCount(0)
  await expect(
    Locator('.Token.TypePrimitive', { hasText: 'string' })
  ).toHaveCount(3)
  await expect(
    Locator('.Token.TypePrimitive', { hasText: 'number' })
  ).toHaveText('number')
  await expect(
    Locator('.Token.Type', { hasText: 'ProtoVisibleItem' })
  ).toHaveText('ProtoVisibleItem')
  await expect(Locator('.Token.KeywordReturn')).toHaveText('return')
  await expect(
    Locator('.Token.LanguageConstant', { hasText: 'true' })
  ).toHaveText('true')
}
