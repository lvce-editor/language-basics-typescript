export const name = 'viewlet.editor-typescript-export-after-return-object'

export const test = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Settings,
  Workspace,
}): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/dropped-items.ts`
  await FileSystem.writeFile(
    filePath,
    `const toDroppedItem = (item: DropDataItem): DroppedItem => {
  if (item.fileSystemHandle) {
    return {
      ...(item.file && { file: item.file }),
      kind: 'file',
      ...(item.electronFilePath && { path: item.electronFilePath }),
      type: item.type,
      value: item.fileSystemHandle,
    }
  }
  return {
    kind: 'file-legacy',
    ...(item.electronFilePath && { path: item.electronFilePath }),
    type: item.type,
    value: item.file as File,
  }
}

export const getDroppedItems = async (id: number, isElectron: boolean): Promise<DroppedItems> => {
  const items = await getDropData(id, { includeElectronFilePaths: isElectron })
  return items
}
`
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(Locator('.Token.KeywordImport')).toHaveText('export')
  await expect(Locator('.Token.KeywordImport ~ .Token.Keyword')).toHaveText(
    'const'
  )
}
