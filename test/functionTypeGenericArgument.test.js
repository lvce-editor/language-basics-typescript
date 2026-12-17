import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  initialLineState,
  TokenMap,
  tokenizeLine,
} from '../src/tokenizeTypeScript.js'

const getLines = (source) => {
  let state = structuredClone(initialLineState)
  return source.split('\n').map((line) => {
    state = tokenizeLine(line, state)
    const tokens = []
    let offset = 0
    for (let i = 0; i < state.tokens.length; i += 2) {
      const length = state.tokens[i + 1]
      tokens.push([
        TokenMap[state.tokens[i]],
        line.slice(offset, offset + length),
      ])
      offset += length
    }
    return tokens
  })
}

const withoutWhitespace = (tokens) =>
  tokens.filter(([kind]) => kind !== 'Whitespace')

test('highlights a function type nested in Readonly<Record<...>> in a multiline arrow signature', () => {
  const lines = getLines(`export const withApplicationRouting = (
  commandMap: Readonly<Record<string, (...args: readonly never[]) => unknown>>,
): Readonly<Record<string, (...args: readonly never[]) => unknown>> => ({
  'Extensions.invokeForApplication': async (applicationId: string, method: string, ...args: readonly unknown[]): Promise<unknown> => {
    if (Object.hasOwn(commandMap, method)) {
      return command(...args)
    }
    return ExtensionHost.invoke(method, ...args)
  },
  ...commandMap,
})
const next = 1`)

  for (const tokens of lines) {
    assert.deepEqual(
      tokens.filter(([kind]) => kind === 'Text'),
      []
    )
  }

  // Parameter type: `commandMap: Readonly<Record<string, ...>>,`
  assert.deepEqual(withoutWhitespace(lines[1]).slice(0, 8), [
    ['VariableName', 'commandMap'],
    ['Punctuation', ':'],
    ['Type', 'Readonly'],
    ['Punctuation', '<'],
    ['Type', 'Record'],
    ['Punctuation', '<'],
    ['TypePrimitive', 'string'],
    ['Punctuation', ','],
  ])
  assert.ok(
    lines[1].some(
      ([kind, text]) => kind === 'TypePrimitive' && text === 'unknown'
    )
  )

  // Return type after the parameter list: `): Readonly<Record<...>> => ({`
  assert.deepEqual(withoutWhitespace(lines[2]).slice(0, 4), [
    ['Punctuation', ')'],
    ['Punctuation', ':'],
    ['Type', 'Readonly'],
    ['Punctuation', '<'],
  ])

  // The object body after the multiline signature is tokenized normally.
  assert.ok(
    lines[7].some(
      ([kind, text]) => kind === 'KeywordReturn' && text === 'return'
    )
  )
  assert.deepEqual(withoutWhitespace(lines[11]).slice(0, 1), [
    ['Keyword', 'const'],
  ])
})

test('highlights parameter names of a two parameter function type inside Record<...>', () => {
  const [tokens] = getLines(
    'const x: Record<Operator, (left: LiteralValue, right: LiteralValue) => LiteralValueOrUnknown> = {}'
  )
  assert.deepEqual(
    tokens.filter(([kind]) => kind === 'Text'),
    []
  )
  assert.deepEqual(
    tokens.find(([, text]) => text === 'right'),
    ['VariableName', 'right']
  )
  assert.ok(
    tokens.some(
      ([kind, text]) => kind === 'Type' && text === 'LiteralValueOrUnknown'
    )
  )
})
