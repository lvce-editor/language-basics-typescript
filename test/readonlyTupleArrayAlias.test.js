import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as TypeScript from '../src/tokenizeTypeScript.js'
import * as TypeScriptReact from '../src/tokenizeTypeScriptReact.js'

for (const [language, tokenizer] of [
  ['TypeScript', TypeScript],
  ['TSX', TypeScriptReact],
]) {
  test(`${language} highlights an alias after a readonly tuple array alias`, () => {
    const previous = tokenizer.tokenizeLine(
      'type CacheHeaders = Readonly<Headers> | readonly (readonly [string, string])[]',
      structuredClone(tokenizer.initialLineState)
    )
    const { tokens } = tokenizer.tokenizeLine(
      'type CacheRequest = string | Readonly<URL>',
      previous
    )

    assert.deepEqual(
      tokens.map((value, index) =>
        index % 2 ? value : tokenizer.TokenMap[value]
      ),
      [
        'Keyword',
        4,
        'Whitespace',
        1,
        'Type',
        12,
        'Whitespace',
        1,
        'Punctuation',
        1,
        'Whitespace',
        1,
        'TypePrimitive',
        6,
        'Whitespace',
        1,
        'Punctuation',
        1,
        'Whitespace',
        1,
        'Type',
        8,
        'Punctuation',
        1,
        'Class',
        3,
        'Punctuation',
        1,
      ]
    )
  })
}
