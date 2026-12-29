import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as TypeScript from '../src/tokenizeTypeScript.js'
import * as TypeScriptReact from '../src/tokenizeTypeScriptReact.js'

const tokenizeLines = (tokenizer, lines) => {
  let state = structuredClone(tokenizer.initialLineState)
  return lines.map((line) => {
    state = tokenizer.tokenizeLine(line, state)
    const tokens = []
    let offset = 0
    for (let index = 0; index < state.tokens.length; index += 2) {
      const length = state.tokens[index + 1]
      tokens.push([tokenizer.TokenMap[state.tokens[index]], line.slice(offset, offset + length)])
      offset += length
    }
    assert.equal(offset, line.length, line)
    return tokens
  })
}

for (const [language, tokenizer] of [
  ['TypeScript', TypeScript],
  ['TSX', TypeScriptReact],
]) {
  for (const keyword of ['var', 'let', 'const']) {
    test(`${language} keeps parenthesized function type context after commas in declare ${keyword}`, () => {
      const lines = [
        `declare ${keyword} ononline: ((this: DedicatedWorkerGlobalScope, ev: Event) => any) | null;`,
        `declare ${keyword} onerror: ((this: DedicatedWorkerGlobalScope, ev: ErrorEvent) => any) | null;`,
        `declare ${keyword} onunhandledrejection: ((this: DedicatedWorkerGlobalScope, ev: PromiseRejectionEvent) => any) | null;`,
        `declare ${keyword} location: WorkerLocation;`,
      ]
      const [ononline, onerror, onunhandledrejection, location] = tokenizeLines(tokenizer, lines)

      for (const [tokens, expectedType] of [
        [ononline, 'Event'],
        [onerror, 'ErrorEvent'],
        [onunhandledrejection, 'PromiseRejectionEvent'],
      ]) {
        assert.deepEqual(
          tokens.filter(([type]) => type === 'Text'),
          [],
          `${language} should not leave text after the first parameter`
        )
        assert.ok(tokens.some(([type, text]) => type === 'Type' && text === 'DedicatedWorkerGlobalScope'))
        assert.ok(
          tokens.some(([type, text]) => type === 'VariableName' && text === 'ev'),
          'ev is a parameter name'
        )
        assert.ok(
          tokens.some(([type, text]) => type === 'Type' && text === expectedType),
          `${expectedType} is a type`
        )
        assert.ok(
          tokens.some(([type, text]) => type === 'TypePrimitive' && text === 'any'),
          'any is a primitive type'
        )
        assert.ok(
          tokens.some(([type, text]) => type === 'TypePrimitive' && text === 'null'),
          'null is a primitive type'
        )
      }

      assert.deepEqual(location.slice(-2), [
        ['Type', 'WorkerLocation'],
        ['Punctuation', ';'],
      ])
    })
  }
}
