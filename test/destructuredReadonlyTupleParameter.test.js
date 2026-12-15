import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as TypeScript from '../src/tokenizeTypeScript.js'
import * as TypeScriptReact from '../src/tokenizeTypeScriptReact.js'

// Tokenizes consecutive lines, carrying the line state forward, and returns
// the non-whitespace tokens of each line as [tokenName, text] pairs.
const tokenizeLines = (tokenizer, lines) => {
  let lineState = structuredClone(tokenizer.initialLineState)
  return lines.map((line) => {
    lineState = tokenizer.tokenizeLine(line, lineState)
    const result = []
    let offset = 0
    for (let index = 0; index < lineState.tokens.length; index += 2) {
      const name = tokenizer.TokenMap[lineState.tokens[index]]
      const length = lineState.tokens[index + 1]
      if (name !== 'Whitespace') {
        result.push([name, line.slice(offset, offset + length)])
      }
      offset += length
    }
    return result
  })
}

for (const [language, tokenizer] of [
  ['TypeScript', TypeScript],
  ['TSX', TypeScriptReact],
]) {
  test(`${language} highlights a destructured readonly tuple parameter and its readonly array return type`, () => {
    const [declaration, following] = tokenizeLines(tokenizer, [
      'const getModeRows = ([modeName, mode]: readonly [string, unknown]): readonly Row[] => {',
      'const next = 1',
    ])

    assert.deepEqual(declaration, [
      ['Keyword', 'const'],
      ['Function', 'getModeRows'],
      ['Punctuation', '='],
      ['Punctuation', '('],
      ['Punctuation', '['],
      ['VariableName', 'modeName'],
      ['Punctuation', ','],
      ['VariableName', 'mode'],
      ['Punctuation', ']'],
      ['Punctuation', ':'],
      ['KeywordModifier', 'readonly'],
      ['Punctuation', '['],
      ['TypePrimitive', 'string'],
      ['Punctuation', ','],
      ['TypePrimitive', 'unknown'],
      ['Punctuation', ']'],
      ['Punctuation', ')'],
      ['Punctuation', ':'],
      ['KeywordModifier', 'readonly'],
      ['Type', 'Row'],
      ['Punctuation', '['],
      ['Punctuation', ']'],
      ['Punctuation', '='],
      ['Punctuation', '>'],
      ['Punctuation', '{'],
    ])
    assert.deepEqual(following, [
      ['Keyword', 'const'],
      ['VariableName', 'next'],
      ['Punctuation', '='],
      ['Numeric', '1'],
    ])
  })

  test(`${language} highlights a readonly tuple parameter in a nested flatMap callback`, () => {
    const [, callback, assertion, closing] = tokenizeLines(tokenizer, [
      'const getModeRows = ([modeName, mode]: readonly [string, unknown]): readonly Row[] => {',
      '  return Object.entries(bindings).flatMap(([key, value]: readonly [string, unknown]): readonly Row[] => {',
      '    return value !== null ? (value as Readonly<Record<string, unknown>>) : {}',
      '}',
    ])

    assert.deepEqual(callback, [
      ['KeywordReturn', 'return'],
      ['Class', 'Object'],
      ['Punctuation', '.'],
      ['Function', 'entries'],
      ['Punctuation', '('],
      ['VariableName', 'bindings'],
      ['Punctuation', ')'],
      ['Punctuation', '.'],
      ['Function', 'flatMap'],
      ['Punctuation', '('],
      ['Punctuation', '('],
      ['Punctuation', '['],
      ['VariableName', 'key'],
      ['Punctuation', ','],
      ['VariableName', 'value'],
      ['Punctuation', ']'],
      ['Punctuation', ':'],
      ['KeywordModifier', 'readonly'],
      ['Punctuation', '['],
      ['TypePrimitive', 'string'],
      ['Punctuation', ','],
      ['TypePrimitive', 'unknown'],
      ['Punctuation', ']'],
      ['Punctuation', ')'],
      ['Punctuation', ':'],
      ['KeywordModifier', 'readonly'],
      ['Type', 'Row'],
      ['Punctuation', '['],
      ['Punctuation', ']'],
      ['Punctuation', '='],
      ['Punctuation', '>'],
      ['Punctuation', '{'],
    ])
    assert.deepEqual(assertion, [
      ['KeywordReturn', 'return'],
      ['VariableName', 'value'],
      ['Punctuation', '!'],
      ['Punctuation', '='],
      ['Punctuation', '='],
      ['LanguageConstant', 'null'],
      ['Punctuation', '?'],
      ['Punctuation', '('],
      ['VariableName', 'value'],
      ['KeywordControl', 'as'],
      ['Type', 'Readonly'],
      ['Punctuation', '<'],
      ['Type', 'Record'],
      ['Punctuation', '<'],
      ['TypePrimitive', 'string'],
      ['Punctuation', ','],
      ['TypePrimitive', 'unknown'],
      ['Punctuation', '>'],
      ['Punctuation', '>'],
      ['Punctuation', ')'],
      ['Punctuation', ':'],
      ['Punctuation', '{'],
      ['Punctuation', '}'],
    ])
    assert.deepEqual(closing, [['Punctuation', '}']])
  })

  test(`${language} highlights a tuple parameter type followed by a boolean return type`, () => {
    const [line] = tokenizeLines(tokenizer, [
      'const hasEntry = (entry: [string, unknown]): boolean => true',
    ])

    assert.deepEqual(line, [
      ['Keyword', 'const'],
      ['Function', 'hasEntry'],
      ['Punctuation', '='],
      ['Punctuation', '('],
      ['VariableName', 'entry'],
      ['Punctuation', ':'],
      ['Punctuation', '['],
      ['TypePrimitive', 'string'],
      ['Punctuation', ','],
      ['TypePrimitive', 'unknown'],
      ['Punctuation', ']'],
      ['Punctuation', ')'],
      ['Punctuation', ':'],
      ['TypePrimitive', 'boolean'],
      ['Punctuation', '='],
      ['Punctuation', '>'],
      ['LanguageConstant', 'true'],
    ])
  })

  test(`${language} highlights a string literal type argument without typing its contents`, () => {
    const [line, following] = tokenizeLines(tokenizer, [
      "export const getDetails = async (extension: unknown): Promise<FeatureState<'extension'>> => ({ extension })",
      'const next = 1',
    ])

    assert.deepEqual(line, [
      ['KeywordImport', 'export'],
      ['Keyword', 'const'],
      ['Function', 'getDetails'],
      ['Punctuation', '='],
      ['KeywordModifier', 'async'],
      ['Punctuation', '('],
      ['VariableName', 'extension'],
      ['Punctuation', ':'],
      ['TypePrimitive', 'unknown'],
      ['Punctuation', ')'],
      ['Punctuation', ':'],
      ['Class', 'Promise'],
      ['Punctuation', '<'],
      ['Type', 'FeatureState'],
      ['Punctuation', '<'],
      ['Punctuation', "'"],
      ['String', 'extension'],
      ['Punctuation', "'"],
      ['Punctuation', '>'],
      ['Punctuation', '>'],
      ['Punctuation', '='],
      ['Punctuation', '>'],
      ['Punctuation', '('],
      ['Punctuation', '{'],
      ['VariableName', 'extension'],
      ['Punctuation', '}'],
      ['Punctuation', ')'],
    ])
    assert.deepEqual(following[0], ['Keyword', 'const'])
  })
}
