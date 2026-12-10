import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as TypeScript from '../src/tokenizeTypeScript.js'
import * as TypeScriptReact from '../src/tokenizeTypeScriptReact.js'

const tokenize = (tokenizer, line) => {
  const { tokens } = tokenizer.tokenizeLine(
    line,
    structuredClone(tokenizer.initialLineState)
  )
  const result = []
  let offset = 0
  for (let index = 0; index < tokens.length; index += 2) {
    const name = tokenizer.TokenMap[tokens[index]]
    const length = tokens[index + 1]
    if (name !== 'Whitespace') {
      result.push([name, line.slice(offset, offset + length)])
    }
    offset += length
  }
  return result
}

for (const [language, tokenizer] of [
  ['TypeScript', TypeScript],
  ['TSX', TypeScriptReact],
]) {
  test(`${language} highlights an async arrow function returning a generic union`, () => {
    assert.deepEqual(
      tokenize(
        tokenizer,
        'export const getActiveDocument = async (applicationId: string): Promise<ActiveDocument | undefined> => {'
      ),
      [
        ['KeywordImport', 'export'],
        ['Keyword', 'const'],
        ['Function', 'getActiveDocument'],
        ['Punctuation', '='],
        ['KeywordModifier', 'async'],
        ['Punctuation', '('],
        ['VariableName', 'applicationId'],
        ['Punctuation', ':'],
        ['TypePrimitive', 'string'],
        ['Punctuation', ')'],
        ['Punctuation', ':'],
        ['Class', 'Promise'],
        ['Punctuation', '<'],
        ['Type', 'ActiveDocument'],
        ['Punctuation', '|'],
        ['TypePrimitive', 'undefined'],
        ['Punctuation', '>'],
        ['Punctuation', '='],
        ['Punctuation', '>'],
        ['Punctuation', '{'],
      ]
    )
  })

  test(`${language} highlights generic union arguments in an arrow function parameter`, () => {
    assert.deepEqual(
      tokenize(
        tokenizer,
        'const load = (items: Map<string, Item & Named>): void => {'
      ),
      [
        ['Keyword', 'const'],
        ['Function', 'load'],
        ['Punctuation', '='],
        ['Punctuation', '('],
        ['VariableName', 'items'],
        ['Punctuation', ':'],
        ['Class', 'Map'],
        ['Punctuation', '<'],
        ['TypePrimitive', 'string'],
        ['Punctuation', ','],
        ['Type', 'Item'],
        ['Punctuation', '&'],
        ['Type', 'Named'],
        ['Punctuation', '>'],
        ['Punctuation', ')'],
        ['Punctuation', ':'],
        ['TypePrimitive', 'void'],
        ['Punctuation', '='],
        ['Punctuation', '>'],
        ['Punctuation', '{'],
      ]
    )
  })
}
