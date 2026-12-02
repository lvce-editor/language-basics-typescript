import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  initialLineState,
  TokenMap,
  tokenizeLine,
} from '../src/tokenizeTypeScript.js'

test('highlights a generic async arrow with a callback parameter and return type', () => {
  const lines =
    `const getOptional = async <T>(callback: () => Promise<T>): Promise<T | undefined> => {
  try {
    return await callback()
  } catch {
    return undefined
  }
}
const next = true`.split('\n')

  let state = structuredClone(initialLineState)
  const tokensByLine = lines.map((line) => {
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
    assert.equal(offset, line.length)
    return tokens
  })

  assert.equal(
    tokensByLine[0].filter(
      ([type, text]) => type === 'Class' && text === 'Promise'
    ).length,
    2
  )
  assert.ok(
    tokensByLine[0].some(
      ([type, text]) => type === 'TypePrimitive' && text === 'undefined'
    )
  )
  assert.ok(
    tokensByLine[3].some(
      ([type, text]) => type === 'KeywordControl' && text === 'catch'
    )
  )
  assert.ok(
    tokensByLine[7].some(
      ([type, text]) => type === 'LanguageConstant' && text === 'true'
    )
  )
  assert.ok(
    tokensByLine.every((tokens) => tokens.every(([type]) => type !== 'Text'))
  )
})
