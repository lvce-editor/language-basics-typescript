import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  initialLineState,
  TokenMap,
  tokenizeLine,
} from '../src/tokenizeTypeScript.js'

const getNamedTokens = (line) => {
  const { tokens } = tokenizeLine(line, structuredClone(initialLineState))
  const named = []
  let position = 0
  for (let index = 0; index < tokens.length; index += 2) {
    const length = tokens[index + 1]
    named.push([
      line.slice(position, position + length),
      TokenMap[tokens[index]],
    ])
    position += length
  }
  return named
}

test('highlights ambient arrow parameter types after a primitive parameter', () => {
  const named = getNamedTokens(
    'export declare const f: (a?: string, b: string, c?: Readonly<S>) => X;'
  )
  const typeOf = (text) => named.find(([value]) => value === text)?.[1]
  assert.equal(typeOf('string'), 'TypePrimitive')
  assert.equal(typeOf('Readonly'), 'Type')
  assert.equal(typeOf('S'), 'Type')
  assert.equal(typeOf('=>'), 'Punctuation')
  assert.equal(typeOf('X'), 'Type')
})

test('keeps highlighting declarations after an ambient parameter list with array types', () => {
  let state = structuredClone(initialLineState)
  state = tokenizeLine(
    'export declare const dispose: () => Promise<void>, invoke: (method: string, ...params: readonly unknown[]) => Promise<any>',
    state
  )
  const { tokens } = tokenizeLine('declare let currentValue: X', state)
  assert.equal(TokenMap[tokens[0]], 'KeywordDeclare')
})
