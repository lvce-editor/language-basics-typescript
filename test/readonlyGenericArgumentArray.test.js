import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  initialLineState,
  TokenMap,
  tokenizeLine,
} from '../src/tokenizeTypeScript.js'

const getTokens = (line) => {
  const { tokens } = tokenizeLine(line, structuredClone(initialLineState))
  const result = []
  let offset = 0
  for (let i = 0; i < tokens.length; i += 2) {
    const length = tokens[i + 1]
    result.push([TokenMap[tokens[i]], line.slice(offset, offset + length)])
    offset += length
  }
  return result
}

test('highlights readonly grouped array as a generic argument', () => {
  const tokens = getTokens(
    'const x: Readonly<Record<string, readonly (keyof Y)[]>> = {}'
  )
  const start = tokens.findIndex(([, text]) => text === 'readonly')
  assert.deepEqual(tokens.slice(start), [
    ['KeywordModifier', 'readonly'],
    ['Whitespace', ' '],
    ['Punctuation', '('],
    ['KeywordOperator', 'keyof'],
    ['Whitespace', ' '],
    ['Type', 'Y'],
    ['Punctuation', ')'],
    ['Punctuation', '['],
    ['Punctuation', ']'],
    ['Punctuation', '>'],
    ['Punctuation', '>'],
    ['Whitespace', ' '],
    ['Punctuation', '='],
    ['Whitespace', ' '],
    ['Punctuation', '{'],
    ['Punctuation', '}'],
  ])
})

test('highlights union members of a readonly grouped array generic argument', () => {
  const tokens = getTokens('const y: Map<string, readonly (A | B)[]> = {}')
  assert.deepEqual(
    tokens.filter(([, text]) => text === 'A' || text === 'B'),
    [
      ['Type', 'A'],
      ['Type', 'B'],
    ]
  )
})
