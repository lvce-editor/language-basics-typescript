export const name =
  'viewlet.editor-typescript-catch-after-declaration-annotation'

export const test = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Settings,
  Workspace,
}): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/measure.ts`
  await FileSystem.writeFile(
    filePath,
    `const measure = async (missing: Request[]) => {
  let measuredWidths: readonly number[]
  let measurementSucceeded = true
  try {
    measuredWidths = await measureTextWidths(missing.map((request) => request.value))
  } catch {
    measurementSucceeded = false
    measuredWidths = missing.map(() => fallbackTextWidth)
  }
  return measuredWidths
}
`
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(
    Locator('.Token.KeywordControl', { hasText: 'catch' })
  ).toHaveText('catch')
  await expect(
    Locator('.Token.VariableName', { hasText: 'measurementSucceeded' })
  ).toHaveText('measurementSucceeded')
}
