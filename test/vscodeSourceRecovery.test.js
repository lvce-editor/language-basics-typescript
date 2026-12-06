import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as TypeScript from '../src/tokenizeTypeScript.js'
import * as TypeScriptReact from '../src/tokenizeTypeScriptReact.js'

// Excerpts from VS Code sources that made the tokenizer throw or emit Text.
const sources = {
  'keyword object keys': `const Modifiers = {
  class: 1 << 13,
  interface: 1 << 14,
  enum: 1 << 16,
  import: 1 << 18,
} as const`,
  'enum members with block comments': `export const enum MetadataConsts {
  LANGUAGEID_MASK /*            */ = 0b00000000_00000000_00000000_11111111,
}`,
  'generic construct signatures': `export interface IConstructorSignature<T, Args extends any[] = []> {
  new <Services extends BrandedService[]>(...args: [...Args, ...Services]): T
}`,
  'parenthesized function return types': `export const memoizeLast = <A, T>(fn: (args: A) => T): ((args: A) => T) => {
  let last: { arg: A; result: T } | undefined
}`,
  'template literal type unions': `export type AppResourcePath =
  | \`a\${string}\`
  | \`b\${string}\``,
  'conditional types': `type Unwrap<T> = T extends Promise<infer U> ? U : never`,
  'parenthesized array property types': `interface IKeybindingItem {
  keys: (KeyCode | ScanCode)[]
  when: string | undefined
}`,
  'declare interface with generic methods': `declare interface Crypto {
  getRandomValues<T extends ArrayBufferView | null>(array: T): T
}`,
  'strings in returned objects': `function toJSON() {
  return { "id": this.id, \`label\`: this.label, 0: 1 }
}`,
}

const getTokenNames = (tokenizer, tokens) => {
  const names = []
  for (let i = 0; i < tokens.length; i += 2) {
    names.push(tokenizer.TokenMap[tokens[i]])
  }
  return names
}

for (const [language, tokenizer] of [
  ['TypeScript', TypeScript],
  ['TSX', TypeScriptReact],
]) {
  for (const [name, source] of Object.entries(sources)) {
    test(`${language} recovers from ${name}`, () => {
      let lineState = structuredClone(tokenizer.initialLineState)
      for (const line of `${source}\nconst after = 1`.split('\n')) {
        const previousStack = JSON.stringify(lineState.stack)
        const result = tokenizer.tokenizeLine(line, lineState)
        assert.equal(JSON.stringify(lineState.stack), previousStack)
        let length = 0
        for (let i = 1; i < result.tokens.length; i += 2) {
          length += result.tokens[i]
        }
        assert.equal(length, line.length)
        assert.ok(
          !getTokenNames(tokenizer, result.tokens).includes('Text'),
          `unexpected Text token in ${JSON.stringify(line)}`
        )
        lineState = result
      }
      const { tokens } = tokenizer.tokenizeLine('const after = 1', lineState)
      assert.deepEqual(getTokenNames(tokenizer, tokens).slice(0, 3), [
        'Keyword',
        'Whitespace',
        'VariableName',
      ])
    })
  }
}
