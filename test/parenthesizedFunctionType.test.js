import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  initialLineState,
  TokenMap,
  tokenizeLine,
} from '../src/tokenizeTypeScript.js'

test('highlights an export after a parenthesized callback array', () => {
  for (const type of [
    '() => void',
    '(value: number) => Promise<void>',
    '() => Record<string, number>',
    '() => string[]',
    '() => [number, boolean]',
    '() => { ready: boolean }',
  ]) {
    let state = tokenizeLine(
      `const callbacks: (${type})[] = []`,
      structuredClone(initialLineState)
    )
    assert.ok(
      state.tokens.every(
        (token, index) => index % 2 !== 0 || TokenMap[token] !== 'Text'
      ),
      type
    )
    state = tokenizeLine('', state)

    const line = 'export const waitUntilVisible = (): Promise<void> => {'
    state = tokenizeLine(line, state)
    const tokens = []
    let offset = 0
    for (let index = 0; index < state.tokens.length; index += 2) {
      const length = state.tokens[index + 1]
      tokens.push([
        TokenMap[state.tokens[index]],
        line.slice(offset, offset + length),
      ])
      offset += length
    }

    assert.deepEqual(tokens.slice(0, 5), [
      ['KeywordImport', 'export'],
      ['Whitespace', ' '],
      ['Keyword', 'const'],
      ['Whitespace', ' '],
      ['Function', 'waitUntilVisible'],
    ])
    assert.ok(
      tokens.some(([kind, text]) => kind === 'TypePrimitive' && text === 'void')
    )
  }
})
