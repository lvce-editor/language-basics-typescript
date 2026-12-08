import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  initialLineState,
  TokenMap,
  tokenizeLine,
} from '../src/tokenizeTypeScript.js'

const tokenizeLines = (lines) => {
  let state = structuredClone(initialLineState)
  const result = []
  for (const line of lines) {
    const next = tokenizeLine(line, state)
    const tokens = []
    let offset = 0
    for (let i = 0; i < next.tokens.length; i += 2) {
      const length = next.tokens[i + 1]
      tokens.push([
        TokenMap[next.tokens[i]],
        line.slice(offset, offset + length),
      ])
      offset += length
    }
    result.push(tokens)
    state = next
  }
  return result
}

const findToken = (lines, text) => {
  for (const tokens of lines) {
    const match = tokens.find(([, value]) => value === text)
    if (match) {
      return match[0]
    }
  }
  return undefined
}

const snippet = [
  'let measuredWidths: readonly number[]',
  'let measurementSucceeded = true',
  'try {',
  '  measuredWidths = await TextMeasurementWorker.measureTextWidths(',
  '    missing.map((request) => request.value),',
  '    400,',
  '  )',
  '} catch {',
  '  measurementSucceeded = false',
  '  measuredWidths = missing.map(() => fallbackTextWidth)',
  '}',
]

test('highlights catch as control flow after a typed declaration without initializer', () => {
  const lines = tokenizeLines(snippet)
  assert.equal(findToken(lines, 'catch'), 'KeywordControl')
})

test('does not type identifiers after catch that follow an array annotation', () => {
  const lines = tokenizeLines(snippet)
  assert.equal(findToken(lines, 'fallbackTextWidth'), 'VariableName')
  assert.equal(findToken(lines, 'measurementSucceeded'), 'VariableName')
})

for (const annotation of ['number[]', 'readonly number[]', 'Array<string>[]']) {
  test(`highlights control flow after let x: ${annotation} followed by a declaration`, () => {
    const lines = tokenizeLines([
      `let value: ${annotation}`,
      'let done = true',
      'if (done) {',
      '}',
    ])
    assert.equal(findToken(lines, 'if'), 'KeywordControl')
  })
}

test('keeps a union continued on the next line after an array annotation', () => {
  const lines = tokenizeLines([
    'let response: readonly string[]',
    '  | Unavailable',
  ])
  assert.equal(findToken(lines, 'Unavailable'), 'Type')
})
