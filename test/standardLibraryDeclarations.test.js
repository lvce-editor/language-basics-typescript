import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import * as TypeScript from '../src/tokenizeTypeScript.js'

test('highlights array methods and comments after the concat overload in lib.es5.d.ts', async () => {
  const source = await readFile(
    new URL(import.meta.resolve('typescript/lib/lib.es5.d.ts')),
    'utf8'
  )
  const expectedTokens = new Map([
    [
      'concat(...items: (T | ConcatArray<T>)[]): T[];',
      [
        ['Type', 'ConcatArray'],
        ['Punctuation', '|'],
      ],
    ],
    [
      '* Returns the index of the first occurrence of a value in an array.',
      [
        [
          'Comment',
          '* Returns the index of the first occurrence of a value in an array.',
        ],
      ],
    ],
    [
      'sort(compareFn?: (a: T, b: T) => number): this;',
      [
        ['Function', 'sort'],
        ['VariableName', 'b'],
        ['TypePrimitive', 'number'],
      ],
    ],
    [
      'new <T>(...items: T[]): T[];',
      [
        ['KeywordNew', 'new'],
        ['VariableName', 'items'],
        ['Type', 'T'],
      ],
    ],
    [
      'indexOf(searchElement: T, fromIndex?: number): number;',
      [
        ['Function', 'indexOf'],
        ['TypePrimitive', 'number'],
      ],
    ],
  ])
  const checkedLines = new Set()
  let state = structuredClone(TypeScript.initialLineState)
  for (const line of source.split(/\r?\n/)) {
    state = TypeScript.tokenizeLine(line, state)
    const expected = expectedTokens.get(line.trim())
    if (!expected) {
      continue
    }
    const tokens = []
    let offset = 0
    for (let index = 0; index < state.tokens.length; index += 2) {
      const length = state.tokens[index + 1]
      tokens.push([
        TypeScript.TokenMap[state.tokens[index]],
        line.slice(offset, offset + length).trim(),
      ])
      offset += length
    }
    assert.equal(offset, line.length)
    for (const [type, text] of expected) {
      assert.ok(
        tokens.some(
          ([actualType, actualText]) =>
            actualType === type && actualText === text
        ),
        `Expected ${type} token "${text}" in "${line.trim()}"`
      )
    }
    checkedLines.add(line.trim())
  }
  assert.equal(checkedLines.size, expectedTokens.size)
})
