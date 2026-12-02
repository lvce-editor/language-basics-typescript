import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  initialLineState,
  TokenMap,
  tokenizeLine,
} from '../src/tokenizeTypeScript.js'

for (const annotation of [
  'readonly string[] | { readonly results: readonly string[] }',
  'readonly string[][]\n  | { readonly results: readonly string[] }',
]) {
  test(`highlights control flow after ${annotation}`, () => {
    let state = structuredClone(initialLineState)
    for (const line of `  let response: ${annotation}`.split('\n')) {
      state = tokenizeLine(line, state)
    }
    const { tokens } = tokenizeLine('  if (fn) {', state)
    assert.deepEqual(
      tokens.map((value, index) => (index % 2 ? value : TokenMap[value])),
      [
        'Whitespace',
        2,
        'KeywordControl',
        2,
        'Whitespace',
        1,
        'Punctuation',
        1,
        'VariableName',
        2,
        'Punctuation',
        1,
        'Whitespace',
        1,
        'Punctuation',
        1,
      ]
    )
  })
}

test('continues a union after its object member', () => {
  const declaration = tokenizeLine(
    'let response: readonly string[] | { readonly results: readonly string[] }',
    structuredClone(initialLineState)
  )
  const { tokens } = tokenizeLine('  | Unavailable', declaration)
  assert.deepEqual(
    tokens.map((value, index) => (index % 2 ? value : TokenMap[value])),
    ['Whitespace', 2, 'Punctuation', 1, 'Whitespace', 1, 'Type', 11]
  )
})
