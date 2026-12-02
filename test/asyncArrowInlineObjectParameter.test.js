import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  initialLineState,
  TokenMap,
  tokenizeLine,
} from '../src/tokenizeTypeScript.js'

for (const [position, precedingParameters] of [
  [
    'following named parameters',
    ['  searchValue: string,', '  _args: readonly unknown[],'],
  ],
  ['first in the parameter list', []],
]) {
  test(`highlights a destructured async arrow parameter ${position}`, () => {
    const lines = [
      'export const getPicks = async (',
      ...precedingParameters,
      '  { applicationId }: { applicationId?: string; assetDir: string; platform: number },',
      '): Promise<readonly ProtoVisibleItem[]> => {',
      '  const result = await getItems(applicationId)',
      '  const items = Array.isArray(result) ? (result as readonly ChatQuickPickItem[]) : []',
      "  return items.filter((item) => typeof item.id === 'string')",
      '}',
      'const next = true',
    ]

    let state = structuredClone(initialLineState)
    const tokenized = lines.map((line) => {
      state = tokenizeLine(line, state)
      let offset = 0
      const tokens = []
      for (let index = 0; index < state.tokens.length; index += 2) {
        const length = state.tokens[index + 1]
        tokens.push([
          TokenMap[state.tokens[index]],
          line.slice(offset, offset + length),
        ])
        offset += length
      }
      assert.equal(offset, line.length)
      assert.equal(
        tokens.some(([type]) => type === 'Text'),
        false,
        line
      )
      return tokens
    })

    const [parameter, returnType, , itemsLine, returnLine, , nextLine] =
      tokenized.slice(1 + precedingParameters.length)
    assert.deepEqual(
      parameter.filter(([type]) => type === 'TypePrimitive'),
      [
        ['TypePrimitive', 'string'],
        ['TypePrimitive', 'string'],
        ['TypePrimitive', 'number'],
      ]
    )
    assert.ok(
      returnType.some(
        ([type, text]) => type === 'Type' && text === 'ProtoVisibleItem'
      )
    )
    assert.ok(
      returnType.some(([type, text]) => type === 'Punctuation' && text === '=>')
    )
    assert.deepEqual(itemsLine.slice(-2), [
      ['Punctuation', '['],
      ['Punctuation', ']'],
    ])
    assert.ok(returnLine.some(([type]) => type === 'KeywordReturn'))
    assert.ok(
      nextLine.some(
        ([type, text]) => type === 'LanguageConstant' && text === 'true'
      )
    )
  })
}
