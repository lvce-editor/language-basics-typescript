import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as TypeScript from '../src/tokenizeTypeScript.js'
import * as TypeScriptReact from '../src/tokenizeTypeScriptReact.js'

const tokenizeSource = (tokenizer, source) => {
  let state = structuredClone(tokenizer.initialLineState)
  return source.split('\n').flatMap((line) => {
    const result = tokenizer.tokenizeLine(line, state)
    state = result
    const tokens = []
    let offset = 0
    for (let index = 0; index < result.tokens.length; index += 2) {
      const length = result.tokens[index + 1]
      const text = line.slice(offset, offset + length)
      tokens.push([tokenizer.TokenMap[result.tokens[index]], text])
      offset += length
    }
    assert.equal(offset, line.length, `token lengths for line: ${line}`)
    return tokens.filter(([type]) => type !== 'Whitespace')
  })
}

for (const [language, tokenizer] of [
  ['TypeScript', TypeScript],
  ['TSX', TypeScriptReact],
]) {
  test(`${language} highlights a regex literal followed by a chained type assertion`, () => {
    const tokens = tokenizeSource(
      tokenizer,
      'const chevronMaskImage = /chevron-right\\.svg/ as unknown as string'
    )
    assert.deepEqual(tokens, [
      ['Keyword', 'const'],
      ['VariableName', 'chevronMaskImage'],
      ['Punctuation', '='],
      ['Regex', '/chevron-right\\.svg/'],
      ['KeywordControl', 'as'],
      ['TypePrimitive', 'unknown'],
      ['KeywordControl', 'as'],
      ['TypePrimitive', 'string'],
    ])
  })

  test(`${language} highlights a regex literal followed by a single type assertion`, () => {
    const tokens = tokenizeSource(
      tokenizer,
      'const pattern = /a\\.b/ as string'
    )
    assert.deepEqual(tokens.slice(3), [
      ['Regex', '/a\\.b/'],
      ['KeywordControl', 'as'],
      ['TypePrimitive', 'string'],
    ])
  })

  test(`${language} preserves highlighting after a regex type assertion`, () => {
    const tokens = tokenizeSource(
      tokenizer,
      [
        "import type { Test } from '@lvce-editor/test-with-playwright'",
        '',
        'const chevronMaskImage = /chevron-right\\.svg/ as unknown as string',
        '',
        "export const name = 'title-bar-menu-open-recent-chevron'",
        '',
        'export const test: Test = async ({ expect, Locator }) => {',
        "  const menu = Locator('#Menu-0')",
        '  for (let i = 0; i < 4; i++) {',
        '    await expect(menu).toBeVisible()',
        '  }',
        '}',
      ].join('\n')
    )
    assert.ok(
      tokens.some(
        ([type, text]) => type === 'Regex' && text === '/chevron-right\\.svg/'
      )
    )
    assert.ok(
      tokens.some(([type, text]) => type === 'KeywordControl' && text === 'for')
    )
    assert.ok(
      tokens.some(
        ([type, text]) => type === 'Function' && text === 'toBeVisible'
      )
    )
    assert.ok(
      tokens.some(([type, text]) => type === 'Keyword' && text === 'const')
    )
  })
}
