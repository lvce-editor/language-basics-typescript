export const name = 'viewlet.editor-typescript-generic-construct-signature'

export const test = async ({
  expect,
  FileSystem,
  Locator,
  Main,
  Settings,
  Workspace,
}): Promise<void> => {
  const tmpDir = await FileSystem.getTmpDir()
  const filePath = `${tmpDir}/instantiation.ts`
  await FileSystem.writeFile(
    filePath,
    `export interface IConstructorSignature<T, Args extends any[] = []> {
  new <Services extends BrandedService[]>(...args: [...Args, ...Services]): T
}
const after = 1
`
  )
  await Settings.update({ 'editor.combineWhitespaceTokens': false })
  await Workspace.setUri(tmpDir)
  await Main.openUri(filePath)

  await expect(Locator('.Token.KeywordNew', { hasText: 'new' })).toHaveText(
    'new'
  )
  await expect(
    Locator('.Token.Type', { hasText: 'BrandedService' })
  ).toHaveText('BrandedService')
  await expect(Locator('.Token.VariableName', { hasText: 'after' })).toHaveText(
    'after'
  )
  await expect(Locator('.Token.Text')).toHaveCount(0)
}
