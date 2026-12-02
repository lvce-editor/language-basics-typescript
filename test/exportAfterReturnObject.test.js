import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  initialLineState,
  TokenType,
  tokenizeLine,
} from '../src/tokenizeTypeScript.js'

test('highlights an export after a returned object with conditional spreads', () => {
  const lines = `const toDroppedItem = (item: DropDataItem): DroppedItem => {
  return {
    ...(item.file && { file: item.file }),
    ...(item.path && { path: item.path }),
  }
}
export const getDroppedItems = async (id: number, isElectron: boolean): Promise<DroppedItems> => {}`.split(
    '\n'
  )
  let state = structuredClone(initialLineState)
  for (const line of lines) {
    state = tokenizeLine(line, state)
  }
  assert.deepEqual(state.tokens.slice(0, 6), [
    TokenType.KeywordImport,
    6,
    TokenType.Whitespace,
    1,
    TokenType.Keyword,
    5,
  ])
})
