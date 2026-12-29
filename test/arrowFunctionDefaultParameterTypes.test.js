import assert from 'node:assert/strict'
import { test } from 'node:test'
import { initialLineState, TokenMap, tokenizeLine } from '../src/tokenizeTypeScript.js'

const tokenize = (line) => {
  const { tokens } = tokenizeLine(line, structuredClone(initialLineState))
  const result = []
  let offset = 0
  for (let index = 0; index < tokens.length; index += 2) {
    const length = tokens[index + 1]
    result.push([TokenMap[tokens[index]], line.slice(offset, offset + length)])
    offset += length
  }
  assert.equal(offset, line.length)
  return result
}

const getTypes = (line, text) =>
  tokenize(line)
    .filter((token) => token[1] === text)
    .map((token) => token[0])

test('highlights a number array type like a number type before a default value', () => {
  assert.deepEqual(getTypes('export const create = (init: readonly number[] = [1, 0]): X => {', 'number'), ['TypePrimitive'])
  assert.deepEqual(getTypes('const create = (init: number[] = []) => {}', 'number'), ['TypePrimitive'])
  assert.deepEqual(getTypes('const create = (init: number = 1) => {}', 'number'), ['TypePrimitive'])
  assert.deepEqual(getTypes('const create = async (init: number[] = [1]): Promise<number> => {}', 'number'), ['TypePrimitive', 'TypePrimitive'])
})

test('highlights all parameter types and the return type when one parameter has a default value', () => {
  const line = `const f = (a: Foo, b: number[] = [g(1, 2)], c: Map<string, number> = new Map(), d = ')', e: string = "x"): Bar => {`
  assert.deepEqual(getTypes(line, 'Foo'), ['Type'])
  assert.deepEqual(getTypes(line, 'number'), ['TypePrimitive', 'TypePrimitive'])
  assert.deepEqual(getTypes(line, 'string'), ['TypePrimitive', 'TypePrimitive'])
  assert.deepEqual(getTypes(line, 'Bar'), ['Type'])
})

test('highlights parameter types when the default value continues on the next line', () => {
  assert.deepEqual(getTypes('const create = (init: readonly number[] = [', 'number'), ['TypePrimitive'])
})

test('does not highlight values inside default values as types', () => {
  assert.deepEqual(getTypes('const f = (a: X = { b: value, c: other }) => {}', 'value'), ['VariableName'])
  assert.deepEqual(getTypes('const f = (a: X = b ? c : value) => {}', 'value'), ['VariableName'])
  assert.deepEqual(getTypes('const f = (a = 1, b: X = g(c, value)) => {}', 'value'), ['VariableName'])
})
