export const name = 'viewlet.editor-typescript-catch-after-array-type'

export const test = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Settings,
  Workspace,
}): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/refresh.ts`
  await FileSystem.writeFile(
    filePath,
    `const refresh = async (services: Services) => {
  let workers: readonly TrackedWorker[]
  try {
    workers = await services.getWorkers()
  } catch (error) {
    return []
  }
  return workers
}
`
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(
    Locator('.Token.KeywordControl', { hasText: 'catch' })
  ).toHaveText('catch')
  await expect(Locator('.Token.VariableName', { hasText: 'error' })).toHaveText(
    'error'
  )
}
