export const name = 'viewlet.editor-typescript-negated-conditional-spread'

export const test = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Settings,
  Workspace,
}): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/quick-pick-input.ts`
  await FileSystem.writeFile(
    filePath,
    `const getQuickPickInput = (textInput = false) => {
  return [
    { type: 'div' },
    {
      ...(!textInput && { ariaAutoComplete: 'list', ariaExpanded: true, role: AriaRoles.ComboBox }),
      spellcheck: false,
    },
  ]
}
`
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(Locator('.Token.Punctuation', { hasText: '!' })).toHaveText('!')
  await expect(Locator('.Token.String', { hasText: 'list' })).toHaveText('list')
  await expect(
    Locator('.Token.LanguageConstant', { hasText: 'true' })
  ).toHaveText('true')
  await expect(
    Locator('.Token.VariableName', { hasText: 'ComboBox' })
  ).toHaveText('ComboBox')
}
