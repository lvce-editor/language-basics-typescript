/**
 * @enum number
 */
const State = {
  None: 0,
  TopLevelContent: 1,
  InsideSingleQuoteString: 2,
  InsideDoubleQuoteString: 3,
  AfterKeywordVariableDeclaration: 4,
  BeforeValue: 5,
  AfterKeywordTypeDeclaration: 8,
  BeforeType: 9,
  AfterKeywordDeclare: 10,
  InsideBlockComment: 11,
  InsideLineComment: 12,
  AfterKeywordClass: 13,
  AfterKeywordClassAfterClassName: 14,
  InsideClass: 15,
  AfterType: 16,
  InsideTypeExpression: 17,
  AfterTypeExpression: 18,
  AfterVariableName: 19,
  BeforePropertyAccess: 20,
  AfterKeywordEnum: 21,
  AfterKeywordEnumAfterVariableName: 22,
  InsideEnum: 23,
  InsideEnumAfterVariableName: 24,
  InsideObjectDestructuring: 25,
  InsideObjectDestructuringAfterValue: 26,
  AfterKeywordInterface: 27,
  InsideTypeObject: 28,
  AfterMethodName: 29,
  InsideMethodParameters: 30,
  InsideMethodParametersAfterVariableName: 31,
  AfterMethodParameters: 32,
  AfterPropertyDot: 33,
  InsideBacktickString: 34,
  AfterInterfaceName: 35,
  AfterKeywordImport: 36,
  AfterKeywordFunction: 37,
  InsideGeneric: 38,
  AfterTypeAfterNewLine: 39,
  AfterKeywordInstanceOf: 40,
  AfterKeywordNew: 41,
  AfterKeywordTypeOf: 42,
  InsideObject: 43,
  InsideImportStructure: 44,
  AfterKeywordExport: 45,
  AfterDeclareGlobal: 46,
  InsideDeclareGlobal: 47,
  AfterAmbientFunctionKeyword: 48,
  AfterKeywordReturn: 49,
  InsideReturnArray: 50,
  InsideReturnObject: 51,
  InsideReturnObjectValue: 52,
  BeforeArrowFunctionParameters: 53,
  AfterKeywordPropertyTypeOf: 54,
  AfterPropertyTypeQuery: 55,
  AfterConstructorCallee: 56,
  InsideMethodParameterDefaultValue: 57,
  AfterArrowFunctionReturnType: 58,
  InsideEmbeddedBacktickString: 59,
  BeforeGenericCallTypeArguments: 60,
  InsideObjectDestructuringAfterComma: 61,
  InsideTypeImport: 62,
  AfterTypeImport: 63,
  AfterParenthesizedType: 64,
  AfterTypeObject: 65,
  AfterFunctionName: 66,
  InsideReturnObjectValueArray: 67,
  AfterReturnObjectValuePropertyDot: 68,
  // Marks type arguments that close on the same line, such as `Map<K, V>`.
  TypeArgumentsMarker: 69,
}

/**
 * @enum number
 */
export const TokenType = {
  None: 99999999,
  Keyword: 951,
  Whitespace: 0,
  NewLine: 771,
  VariableName: 2,
  Punctuation: 3,
  String: 4,
  Numeric: 5,
  TypePrimitive: 6,
  LanguageConstant: 7,
  KeywordImport: 8,
  KeywordControl: 9,
  KeywordModifier: 10,
  KeywordReturn: 11,
  KeywordNew: 12,
  Type: 13,
  KeywordDeclare: 14,
  Comment: 15,
  Regex: 16,
  Class: 17,
  StorageModifier: 18,
  KeywordVoid: 19,
  Function: 20,
  FunctionName: 21,
  KeywordOperator: 22,
  Text: 23,
  KeywordThis: 24,
  KeywordAwait: 25,
  Embedded: 999,
  PunctuationTag: 228,
  TagName: 118,
  AttributeName: 119,
}

export const TokenMap = {
  [TokenType.None]: 'None',
  [TokenType.Keyword]: 'Keyword',
  [TokenType.Whitespace]: 'Whitespace',
  [TokenType.NewLine]: 'NewLine',
  [TokenType.VariableName]: 'VariableName',
  [TokenType.Punctuation]: 'Punctuation',
  [TokenType.String]: 'String',
  [TokenType.Numeric]: 'Numeric',
  [TokenType.TypePrimitive]: 'TypePrimitive',
  [TokenType.LanguageConstant]: 'LanguageConstant',
  [TokenType.KeywordImport]: 'KeywordImport',
  [TokenType.KeywordControl]: 'KeywordControl',
  [TokenType.KeywordModifier]: 'KeywordModifier',
  [TokenType.KeywordReturn]: 'KeywordReturn',
  [TokenType.KeywordNew]: 'KeywordNew',
  [TokenType.Type]: 'Type',
  [TokenType.KeywordDeclare]: 'KeywordDeclare',
  [TokenType.Comment]: 'Comment',
  [TokenType.Regex]: 'Regex',
  [TokenType.Class]: 'Class',
  [TokenType.StorageModifier]: 'StorageModifier',
  [TokenType.KeywordVoid]: 'KeywordVoid',
  [TokenType.Function]: 'Function',
  [TokenType.FunctionName]: 'Function',
  [TokenType.KeywordOperator]: 'KeywordOperator',
  [TokenType.Text]: 'Text',
  [TokenType.KeywordThis]: 'KeywordThis',
  [TokenType.KeywordAwait]: 'KeywordAwait',
  [TokenType.Embedded]: 'Embedded',
  [TokenType.PunctuationTag]: 'PunctuationTag',
  [TokenType.TagName]: 'TagName',
  [TokenType.AttributeName]: 'AttributeName',
}

export const initialLineState = {
  functionParameterDepth: 0,
  functionParameterBraceDepth: 0,
  isObjectMethodParameters: false,
  isObjectMethodTypeParameters: false,
  objectMethodTypeObjectDepth: 0,
  hasArrowFunctionParameterDefaultValue: false,
  isArrowFunctionParameters: false,
  isAsyncArrowFunctionParameters: false,
  arrowFunctionParameterObjectDepth: 0,
  destructuredFunctionTypeParameterDepth: 0,
  hasDestructuredFunctionTypeParameterAnnotation: false,
  isArrowFunctionParameterObjectType: false,
  isGenericArrowFunctionParameters: false,
  isFunctionTypeAlias: false,
  isTypeAssertion: false,
  objectDepth: 0,
  squareBracketDepth: 0,
  canStartObjectElement: false,
  parenthesisDepth: 0,
  state: State.TopLevelContent,
  /**
   * @type {any[]}
   */
  stack: [],
  embeddedLanguageState: '',
}

const RE_LINE_COMMENT = /^\/\/[^\n]*/
const RE_KEYWORD =
  /^(?:yield|with|while|void|var|undefined|typeof|type|true|try|throw|this|static|switch|super|readonly|return|public|protected|private|package|null|new|let|interface|instanceof|in|import|implements|if|function|for|finally|from|false|extends|export|enum|else|do|delete|default|debugger|declare|continue|const|constructor|class|catch|case|break|await|async|accessor|abstract|as)\b/

const RE_WHITESPACE = /^\s+/
const RE_NON_ASCII_TEXT = /^[^\x00-\x7f]+/u
const RE_VARIABLE_NAME = /^[\#\$a-zA-Z\_][\$a-zA-Z\_\d]*/
const RE_OBJECT_PROPERTY_TYPE = /^type\b(?=\s*[:,}])/
const RE_PARAMETER_NAMED_TYPE = /^type\b(?=\s*(?:[,:?)]|=(?![=>])))/
const RE_PARAMETER_NAME_PREFIX = /[(,]\s*$/
const RE_MAPPED_TYPE_EXTENDS = /^extends(?=\s)(?!\s*\??:)/
const RE_MAPPED_TYPE_AS = /^as(?=\s)(?!\s*\??:)/
const RE_PUNCTUATION = /^[:,;\{\}\[\]\.=\(\)>\+\-\*]/
const RE_QUOTE_SINGLE = /^'/
const RE_QUOTE_DOUBLE = /^"/
const RE_OBJECT_PROPERTY_QUOTE_SINGLE = /^'(?=(?:\\.|[^'\\])*'\s*:)/
const RE_OBJECT_PROPERTY_QUOTE_DOUBLE = /^"(?=(?:\\.|[^"\\])*"\s*:)/
const RE_OBJECT_METHOD_QUOTE_SINGLE = /^'(?=(?:\\.|[^'\\])*'\s*\()/
const RE_OBJECT_METHOD_QUOTE_DOUBLE = /^"(?=(?:\\.|[^"\\])*"\s*\()/
const RE_STRING_SINGLE_QUOTE_CONTENT = /^[^\\']+/
const RE_STRING_DOUBLE_QUOTE_CONTENT = /^[^\\"]+/
const RE_NUMERIC = /^(?:-)?\d+/
const RE_COLON = /^\:/
const RE_COLON_OPTIONAL = /^\??\:/
const TYPE_PRIMITIVE_PATTERN =
  '(?:string|boolean|number|bigint|symbol|void|any|null|undefined|object|true|false|unknown)'
const RE_TYPE_PRIMITIVE = new RegExp(`^${TYPE_PRIMITIVE_PATTERN}\\b`)

const RE_EQUAL = /^=/
const RE_PARAMETER_DEFAULT_EQUAL = /^=(?!>)/
const RE_PARAMETER_DEFAULT_WHITESPACE = /^\s+(?==(?!>))/
const RE_SEMICOLON = /^;/
const RE_KEYWORD_CONST = /^const\b/
const RE_KEYWORD_VARIABLE_DECLARATION = /^(?:const|let|var)\b/
const RE_USING_DECLARATION =
  /^using\b(?=\s+(?:[\#\$a-zA-Z\_][\$a-zA-Z\_\d]*|[\{\[]))/
const RE_KEYWORD_LET = /^(?:let)\b/
const RE_KEYWORD_ENUM = /^(?:enum)\b/
const RE_KEYWORD_CLASS = /^(?:class)\b/
const RE_KEYWORD_INTERFACE = /^(?:interface)\b/
const RE_LINE_COMMENT_START = /^\/\//
const RE_LINE_COMMENT_CONTENT = /^[^\n]+/
const RE_NEWLINE_WHITESPACE = /^\n\s*/
const RE_BLOCK_COMMENT_START = /^\/\*/
const RE_EMBEDDED_LANGUAGE_COMMENT = /^\/\*\s*([a-zA-Z][\w-]*)\s*\*\/(?=\s*`)/
const RE_BLOCK_COMMENT_CONTENT = /^.+?(?=\*\/)/
const RE_BLOCK_COMMENT_END = /^\*\//
const RE_SLASH = /^\//
// copied from https://github.com/PrismJS/prism/blob/master/components/prism-javascript.js#L57
const RE_REGEX =
  /((?:^|\b(?:return|yield))\s*)\/(?:\[(?:[^\]\\\r\n]|\\.)*\]|\\.|[^/\\\[\r\n])+\/[dgimyus]{0,7}(?=(?:\s|\/\*(?:[^*]|\*(?!\/))*\*\/)*(?:$|[\r\n,.;:})\]]|\/\/|as\b))/
const RE_ANYTHING_UNTIL_END = /^.+/s
const RE_CURLY_OPEN = /^\{/
const RE_CURLY_CLOSE = /^\}/
const RE_KEYWORD_CLASS_PROPERTY_MODIFIER =
  /^(?:override|public|protected|private|readonly|accessor)\b/

const RE_VERTICAL_LINE = /^\|/
const RE_ROUND_OPEN = /^\(/
const RE_ROUND_CLOSE = /^\)/
const RE_QUESTION_MARK_COLON = /^\?\:/
const RE_EXLAMATION_MARK_COLON = /^\!\:/
const RE_ARROW = /^\=\>/
const RE_AMPERSAND = /^\&/
const RE_COMMA = /^\,/
const RE_DOT = /^\./
const RE_SQUARE_OPEN = /^\[/
const RE_SQUARE_CLOSE = /^\]/
const RE_BINDING_PATTERN_END = /[\]\}]\s*$/
const RE_QUESTION_MARK = /^\?/
const RE_EXCLAMATION_MARK = /^\!/
const RE_STAR = /^\*/
const RE_AS = /^as/
const RE_ESCAPE = /^\\.?/
const RE_ANGLE_OPEN = /^</
const RE_ANGLE_CLOSE = /^>/
const RE_OPERATOR = /^[!\*\?\.\:\|\%\&\^@~]/
const RE_METHOD_NAME = /^[\w\d]+(?=\s*(\(|\:\s*function|\:\s*\())/
// Leave parenthesized function types to the type-expression parser.
const RE_OPTIONAL_CALLBACK_NAME = /^[\w\d]+(?=\s*\?\:\s*\((?!\s*\())/
const RE_GENERIC_FUNCTION_CALL_NAME = /^[\w]+(?=<(?:[^<>\n]|<[^<>\n]*>)+>\s*\()/
const RE_FUNCTION_CALL_NAME =
  /^[\w]+(?=\s*(\(|\=\s*function|\=\s*async\b|\=\s*\())/
const RE_GENERIC_ARROW_FUNCTION_NAME =
  /^[\w]+(?=\s*=\s*<(?:[^<>\n]|<[^<>\n]*>)+>\s*\()/
const RE_PARENTHESIZED_AWAIT_VARIABLE_NAME = /^[\w]+(?=\s*=\s*\(\s*await\b)/

const RE_PROPERTY_PARENTHESIZED_TYPE = /^[\w$]+\s*\??\s*:\s*\(/

/**
 * A property such as `keys: (string | Info)[]` has a parenthesized type, not
 * a function type. Only a parenthesis followed by `=>` starts parameters.
 * @param {string} part
 */
const isPropertyParenthesizedType = (part) => {
  const match = part.match(RE_PROPERTY_PARENTHESIZED_TYPE)
  if (!match) {
    return false
  }
  let depth = 0
  for (let i = match[0].length - 1; i < part.length; i++) {
    if (part[i] === '(') {
      depth++
    } else if (part[i] === ')') {
      depth--
      if (depth === 0) {
        return !/^\s*=>/.test(part.slice(i + 1))
      }
    }
  }
  return false
}

// `type` only starts a declaration when an alias name and `=` or `<` follow.
const RE_TYPE_ALIAS_DECLARATION =
  /^type(?:\s+[\#\$a-zA-Z\_][\$a-zA-Z\_\d]*\s*(?:<|=(?![=>])|$)|\s*$)/
// Keywords are property names in object literals, e.g. `{ import: 1 }`.
const RE_KEYWORD_PROPERTY_NAME = /^[a-z]+(?=\s*\??:(?!:))/
const RE_KEYWORD_PROPERTY_PREFIX = /(?:^|[{,;])\s*$/

/**
 * Whether a type starting with `(` is a parenthesized type, such as
 * `(keyof T)[]`, rather than function type parameters followed by `=>`.
 * @param {string} part
 */
const isParenthesizedTypeStart = (part) => {
  let depth = 0
  for (let i = 0; i < part.length; i++) {
    const char = part[i]
    if (char === '(') {
      depth++
    } else if (char === ')') {
      depth--
      if (depth === 0) {
        const rest = part.slice(i + 1)
        // Leave grouped function and constructor types to the existing parser.
        return (
          !/^\s*=>/.test(rest) &&
          !/^\s*$/.test(rest) &&
          !part.slice(0, i).includes('=>')
        )
      }
    } else if (char === "'" || char === '"' || char === '`') {
      return false
    }
  }
  return false
}

/**
 * Whether type arguments starting with `<` close on the same line.
 * @param {string} part
 */
const hasClosingTypeArguments = (part) => {
  let depth = 0
  for (let i = 0; i < part.length; i++) {
    const char = part[i]
    if (char === '<') {
      depth++
    } else if (char === '>' && part[i - 1] !== '=') {
      depth--
      if (depth === 0) {
        return true
      }
    } else if (char === '(' && RE_INLINE_FUNCTION_TYPE.test(part.slice(i))) {
      // Skip a function type type argument, such as `(...args: T[]) => U` in
      // Readonly<Record<string, (...args: T[]) => U>>.
      i = part.indexOf(')', i)
    } else if (char === '=' && part[i + 1] === '>') {
      i++
    } else if (char === ';' || char === '{' || char === '=' || char === '(') {
      // Leave other function types and object types to the existing parser.
      return false
    }
  }
  return false
}

const isParenthesizedFunctionDeclaration = (line, index) => {
  const part = line.slice(index)
  const match = part.match(
    /^[\w]+\s*=\s*(?:async\s+)?(?:<(?:[^<>\n]|<[^<>\n]*>)+>\s*)?\(/
  )
  if (!match) {
    return true
  }
  let depth = 0
  for (let i = match[0].length - 1; i < part.length; i++) {
    if (part[i] === '(') {
      depth++
    } else if (part[i] === ')') {
      depth--
      if (depth === 0) {
        return /^\s*(?::[^=\n]+)?\s*=>/.test(part.slice(i + 1))
      }
    }
  }
  return true
}

const RE_ARROW_FUNCTION_PARAMETERS_START =
  /(?:^|\s)(?:const|let|var)\s+[\#\$a-zA-Z\_][\$a-zA-Z\_\d]*\s*=\s*(?:async\s+)?\($/
const RE_GENERIC_ARROW_FUNCTION_TYPE_PARAMETERS_START =
  /(?:^|\s)(?:const|let|var)\s+[\#\$a-zA-Z\_][\$a-zA-Z\_\d]*\s*=\s*(?:async\s+)?<$/
const RE_GENERIC_ARROW_FUNCTION_TYPE_PARAMETERS_END =
  /^<(?:[^<>\n]|<[^<>\n]*>)+>\s*\(\s*$/
const RE_UNAMBIGUOUS_GENERIC_ARROW_FUNCTION_TYPE_PARAMETERS =
  /^<[^>\n]*(?:extends\b|,|=)/
const RE_SINGLE_LINE_GENERIC_ARROW_FUNCTION =
  /^<(?:[^<>\n]|<[^<>\n]*>)+>\s*\((?:[^()\n]|\([^()\n]*\))*\)\s*(?::[^=\n]+)?=>/
const RE_ARROW_FUNCTION_PARAMETER_NAME =
  /^[\#\$a-zA-Z\_][\$a-zA-Z\_\d]*(?=\??\s*:)/
const RE_DESTRUCTURED_PARAMETER_END = /^\s*[}\]]\s*$/
const RE_DESTRUCTURED_PARAMETER_ANNOTATION = /^:\s*[\w$]+\s*\)\s*:/

const RE_NUMERIC_2 =
  /^(?:(?:[0-9][0-9_]*(\.)[0-9][0-9_]*[eE][+-]?[0-9][0-9_]*(n)?\b)|(?:[0-9][0-9_]*(\.)[eE][+-]?[0-9][0-9_]*(n)?\b)|(?:(\.)[0-9][0-9_]*[eE][+-]?[0-9][0-9_]*(n)?\b)|(?:[0-9][0-9_]*[eE][+-]?[0-9][0-9_]*(n)?\b)|(?:[0-9][0-9_]*(\.)[0-9][0-9_]*(n)?\b)|(?:[0-9][0-9_]*(\.)[0-9][0-9_]*(n)?\b)|(?:[0-9][0-9_]*(\.)(n)?\B)|(?:(\.)[0-9][0-9_]*(n)?\b)|(?:[0-9][0-9_]*(n)?\b(?!\.))|(?:0(?:x|X)[0-9a-fA-F][0-9a-fA-F_]*(n)?\b)|(?:0(?:b|B)[01][01_]*(n)?\b)|(?:0(?:o|O)?[0-7][0-7_]*(n)?\b))/ // 1.1E+3
const RE_NUMERIC_HEX = /0(?:x|X)[0-9a-fA-F][0-9a-fA-F_]*(n)?\b/
const RE_NUMERIC_BINARY = /0(?:b|B)[01][01_]*(n)?\b/
const RE_NUMERIC_OCTAL = /0(?:o|O)?[0-7][0-7_]*(n)?\b/
const RE_QUOTE_BACKTICK = /^`/
const RE_STRING_BACKTICK_QUOTE_CONTENT = /^[^`\\$]+/
const RE_STRING_ESCAPE = /^\\./
const RE_DOLLAR_CURLY_OPEN = /^\$\{/
const RE_DOLLAR = /^\$/
const RE_KEYWORD_TYPE = /^type\b/
const RE_EXPORT_TYPE_LIST = /^type\b(?=\s*(?:\{|\*))/
const RE_KEYWORD_IN = /^in\b/
const RE_KEYWORD_OF = /^of\b/
const RE_KEYWORD_FUNCTION = /^function\b/
const RE_KEYWORD_CONSTRUCTOR = /^constructor\b/
const RE_KEYWORD_EXTENDS = /^extends\b/
const RE_KEYWORD_KEYOF = /^keyof\b/
const RE_TYPE_OPERATOR = /^(?:keyof|unique|infer)\b(?=\s+[\w$(\[{])/
const RE_KEYWORD_READONLY = /^readonly\b/
const RE_KEYWORD_TYPE_PARAMETER_MODIFIER = /^(?:const|in|out|readonly)\b/
const RE_KEYWORD_ASYNC = /^async\b/
const RE_KEYWORD_AS = /^as\b/
const RE_TYPE_ASSERTION =
  /^as\s+(?:(?:const|readonly)\b|(?:Record|Readonly)\s*<|\{)/
const RE_PRIMITIVE_TYPE_ASSERTION = new RegExp(
  `^as\\s+${TYPE_PRIMITIVE_PATTERN}\\b`
)
const RE_TYPE_ASSERTION_NEXT_LINE = /^as\s*$/
const RE_KEYWORD_FROM = /^from\b/
const RE_KEYWORD_GLOBAL = /^global\b/
const RE_SHEBANG = /^\#\!\/.*/
const RE_SPREAD = /^\.\.\./
const RE_SPREAD_BEFORE_NEW = /^\.\.\.(?=\s*new(?![\w$]))/
const RE_BUILTIN_CLASS =
  /^(?:Array|Object|Promise|ArrayBuffer|URL|URLSearchParams|WebSocket|FileSystemHandle|FileSystemFileHandle|Function|StorageEvent|MessageEvent|MessageChannel|Int32Array|Uint32Array|Uint8Array|Uint8ClampedArray|Boolean|String|Error|Set|RegExp|Map|WeakMap|RangeError|Date|DOMMatrixReadOnly(?!\s*:)|Headers|Response|Request|Cache|Buffer|MessagePort|FileHandle|X509Certificate|Blob|File|ImageData|HTMLElement|MutationRecord|HTMLVideoElement)\b/

const RE_KEYWORD_NEW = /^new\b/
const RE_KEYWORD_IMPLEMENTS = /^implements\b/
const RE_KEYWORD_IMPORT = /^import\b/
const RE_KEYWORD_TYPE_OF = /^typeof\b/
const RE_GENERIC_MEMBER_NAME = /^[\w$]+(?=\??\s*:)/
const RE_GENERIC_MEMBER_PREFIX = /[({\[,;]\s*(?:\.\.\.)?$/
const RE_INLINE_GENERIC_TYPE_QUERY = /<\s*typeof\b/
const RE_DECLARE = /^declare\b/
const RE_ANYTHING_BUT_SEMICOLON_UNTIL_END = /^[^;]+/s
const RE_ENDS_WITH_EQUAL = /\=\s+$/
const RE_OBJECT_ARGUMENT_START = /(?:,|\()\s*$/
const RE_NAMED_ARROW_FUNCTION_TYPE = /(?:\:|\<)\s*([A-Z_\$][\w\$]*)/g
const RE_FUNCTION_TYPE_WITH_MULTIPLE_NAMED_PARAMETERS =
  /^\s*type\s+\w+\s*=\s*\([^)]*:\s*[A-Z_\$][\w\$]*\s*,[^)]*:\s*[A-Z_\$][\w\$]*\s*\)\s*=>/
const RE_INLINE_FUNCTION_TYPE = /^\([^()]*\)\s*=>/
const RE_PARENTHESIZED_FUNCTION_ARRAY_TYPE =
  /^\(\s*\([^()]*\)\s*=>[^()]*\)\s*\[/
const RE_PARENTHESIZED_UNION_ARRAY =
  /^\(\s*(?:[\w$]+|"[^"]*"|'[^']*')(?:\s*\|\s*(?:[\w$]+|"[^"]*"|'[^']*'))+\s*\)\s*\[/
const RE_PARENTHESIZED_UNION_ARRAY_WITH_COMPLEX_MEMBERS =
  /^\((?=[^)]*\|)[^)]*\)\s*\[/
const RE_READONLY_PARENTHESIZED_ARRAY_START = /:\s*readonly\s*$/
// A readonly grouped array after a comma, such as Record<string, readonly (keyof T)[]>.
const RE_COMMA_BEFORE_READONLY_PARENTHESIZED_ARRAY = /^,\s*readonly\s*\(/
const RE_FUNCTION_PARAMETER_END = /^\)\s*=>/
const RE_TYPED_OBJECT_ARROW_FUNCTION_PARAMETER = /^\{[^}]+\}\s*:\s*(?:[\w$]|\{)/
const RE_FUNCTION_TYPE_ALIAS =
  /^\s*(?:export\s+)?type\s+\w+(?:\s*<[^>]+>)?\s*=\s*(?:<[^>]+>\s*)?\([^)]*\)\s*=>/
const RE_AMBIENT_FUNCTION_TYPE_DECLARATION =
  /^\s*(?:export\s+)?declare\s+const\s+\w+\s*:\s*.*=>/
const RE_GENERIC_FUNCTION_TYPE_ALIAS_START =
  /^\s*(?:export\s+)?type\s+\w+(?:\s*<[^>]+>)?\s*=\s*$/
const RE_EXPORTED_ARROW_FUNCTION_WITH_NAMED_PARAMETER =
  /^\s*export\s+const\s+\w+\s*=\s*(?:async\s+)?\(\w+\s*:\s*[A-Z_\$][\w\$]*\)\s*(?::\s*[A-Z_\$][\w\$]*(?:<[^>]+>)?)?\s*=>/
const RE_RETURNED_ARROW_FUNCTION_WITH_TYPED_BINDING_PATTERN =
  /^\s*return\s+\(\w+\s*:\s*[A-Z_\$][\w\$]*\s*,\s*\{[^}]+\}\s*:\s*\{.*=>.*\}\)\s*:/
const RE_SIMPLE_TYPE_QUERY =
  /^\s*type\s+[\#\$a-zA-Z\_][\$a-zA-Z\_\d]*\s*=\s*typeof\s+[\#\$a-zA-Z\_][\$a-zA-Z\_\d]*\s*$/
const RE_PROPERTY_TYPE_QUERY =
  /^\s*(?:(?:readonly\s+)?[\#\$a-zA-Z\_][\$a-zA-Z\_\d]*\??|(?:export\s+)?declare\s+(?:const|let|var)\s+[\#\$a-zA-Z\_][\$a-zA-Z\_\d]*)\s*:\s*typeof\s+[\#\$a-zA-Z\_][\$a-zA-Z\_\d]*(?:\.[\#\$a-zA-Z\_][\$a-zA-Z\_\d]*)+\s*;?\s*$/

const isUsingDeclaration = (line, index) => {
  if (!RE_USING_DECLARATION.test(line.slice(index))) {
    return false
  }
  const prefix = line.slice(0, index)
  return (
    prefix.trim() === '' ||
    /[;{}]\s*$/.test(prefix) ||
    /^\s*(?:for\s*\(\s*(?:await\s+)?|await\s*)$/.test(prefix)
  )
}

const highlightNamedArrowFunctionTypes = (line, tokens) => {
  const signature =
    line.match(RE_FUNCTION_TYPE_WITH_MULTIPLE_NAMED_PARAMETERS)?.[0] ||
    line.match(RE_EXPORTED_ARROW_FUNCTION_WITH_NAMED_PARAMETER)?.[0] ||
    line.match(RE_RETURNED_ARROW_FUNCTION_WITH_TYPED_BINDING_PATTERN)?.[0]
  if (!signature) {
    return tokens
  }
  const typeRanges = []
  for (const match of signature.matchAll(RE_NAMED_ARROW_FUNCTION_TYPE)) {
    const typeName = match[1]
    const start = match.index + match[0].lastIndexOf(typeName)
    typeRanges.push({
      end: start + typeName.length,
      start,
    })
  }
  if (typeRanges.length === 0) {
    return tokens
  }
  const highlightedTokens = []
  let offset = 0
  let rangeIndex = 0
  for (let index = 0; index < tokens.length; index += 2) {
    const token = tokens[index]
    const length = tokens[index + 1]
    const end = offset + length
    let tokenOffset = offset
    while (
      rangeIndex < typeRanges.length &&
      typeRanges[rangeIndex].end <= tokenOffset
    ) {
      rangeIndex++
    }
    while (
      rangeIndex < typeRanges.length &&
      typeRanges[rangeIndex].start < end
    ) {
      const range = typeRanges[rangeIndex]
      if (range.start > tokenOffset) {
        highlightedTokens.push(token, range.start - tokenOffset)
      }
      const highlightedStart = Math.max(range.start, tokenOffset)
      const highlightedEnd = Math.min(range.end, end)
      highlightedTokens.push(
        token === TokenType.Text || token === TokenType.VariableName
          ? TokenType.Type
          : token,
        highlightedEnd - highlightedStart
      )
      tokenOffset = highlightedEnd
      if (range.end <= end) {
        rangeIndex++
      } else {
        break
      }
    }
    if (tokenOffset < end) {
      highlightedTokens.push(token, end - tokenOffset)
    }
    offset = end
  }
  return highlightedTokens
}

const IDENTIFIER_PATTERN = '[\\#\\$a-zA-Z\\_][\\$a-zA-Z\\_\\d]*'
// A string literal type argument, such as `'extension'` in `FeatureState<'extension'>`.
const STRING_LITERAL_TYPE_PATTERN = `'[^'\\n]*'|"[^"\\n]*"`
// A type argument may itself be generic, such as `FeatureState<'extension'>` in `Promise<FeatureState<'extension'>>`.
const SIMPLE_GENERIC_ARGUMENT_PATTERN = `(?:${STRING_LITERAL_TYPE_PATTERN}|(?:readonly\\s+)?${IDENTIFIER_PATTERN}(?:<[^<>]*>)?(?:\\[\\])*)`
// A type argument may be a union or intersection, such as `Promise<T | undefined>`.
const GENERIC_ARGUMENT_PATTERN = `${SIMPLE_GENERIC_ARGUMENT_PATTERN}(?:\\s*[|&]\\s*${SIMPLE_GENERIC_ARGUMENT_PATTERN})*`
const GENERIC_ARGUMENTS_PATTERN = `<\\s*${GENERIC_ARGUMENT_PATTERN}(?:\\s*,\\s*${GENERIC_ARGUMENT_PATTERN})*\\s*>`
// A tuple type, such as `[string, unknown]` in `([key, value]: [string, unknown]) => void`.
const TUPLE_TYPE_PATTERN = `\\[\\s*(?:\\.\\.\\.)?${GENERIC_ARGUMENT_PATTERN}(?:\\s*,\\s*(?:\\.\\.\\.)?${GENERIC_ARGUMENT_PATTERN})*\\s*\\]`
const SIMPLE_TYPE_MEMBER_PATTERN = `(?:readonly\\s+)?(?:${TUPLE_TYPE_PATTERN}|${IDENTIFIER_PATTERN}(?:${GENERIC_ARGUMENTS_PATTERN})?)(?:\\[\\])*`
const SIMPLE_TYPE_PATTERN = `${SIMPLE_TYPE_MEMBER_PATTERN}(?:\\s*[|&]\\s*${SIMPLE_TYPE_MEMBER_PATTERN})*`
const SIMPLE_PARAMETER_PATTERN = `(?:\\.\\.\\.)?${IDENTIFIER_PATTERN}(?:\\??\\s*:\\s*${SIMPLE_TYPE_PATTERN})?`
const RE_SIMPLE_ARROW_FUNCTION = new RegExp(
  `(?:export\\s+)?(?:const|let|var)\\s+${IDENTIFIER_PATTERN}\\s*=\\s*(?:async\\s+)?\\((\\s*(?:${SIMPLE_PARAMETER_PATTERN}(?:\\s*,\\s*${SIMPLE_PARAMETER_PATTERN})*\\s*,?)?\\s*)\\)\\s*(?::\\s*(?:(${SIMPLE_TYPE_PATTERN})(?=\\s*=>)|(?:asserts\\s+)?${IDENTIFIER_PATTERN}\\s+is\\s+(?:keyof\\s+)?${SIMPLE_TYPE_PATTERN}))?\\s*=>`,
  'g'
)
const RE_DESTRUCTURED_ARROW_FUNCTION_TYPES = new RegExp(
  `[}\\]]\\s*:\\s*(${SIMPLE_TYPE_PATTERN})\\s*\\)\\s*(?::\\s*(${SIMPLE_TYPE_PATTERN}))?\\s*=>`,
  'g'
)
const RE_ARROW_FUNCTION_RETURN_TYPE = new RegExp(
  `^\\s*}\\)\\s*:\\s*(${SIMPLE_TYPE_PATTERN})\\s*=>`,
  'g'
)
const RE_PARAMETER_TYPE = new RegExp(`:\\s*(${SIMPLE_TYPE_PATTERN})`, 'g')
const RE_FUNCTION_PARAMETER_TYPE = new RegExp(
  `(?:^|[(,])\\s*(?:\\.\\.\\.)?${IDENTIFIER_PATTERN}\\??\\s*:\\s*(${SIMPLE_TYPE_PATTERN})`,
  'g'
)
const RE_TYPE_NAME = new RegExp(IDENTIFIER_PATTERN, 'g')
// String literal types are matched so that their contents are skipped, not typed.
const RE_TYPE_NAME_OR_STRING_LITERAL = new RegExp(
  `${STRING_LITERAL_TYPE_PATTERN}|${IDENTIFIER_PATTERN}`,
  'g'
)
const TYPE_IDENTIFIER_PATTERN = '[A-Z_\\$][\\w\\$]*'
const RE_GENERIC_TYPE_ARGUMENTS = new RegExp(
  `${TYPE_IDENTIFIER_PATTERN}<\\s*(${TYPE_PRIMITIVE_PATTERN})\\s*,\\s*(${SIMPLE_TYPE_PATTERN}(?:\\s*,\\s*${SIMPLE_TYPE_PATTERN})*)\\s*>`,
  'dg'
)
const RE_READONLY_MAP_TYPE_OBJECT_ARGUMENT = /ReadonlyMap\s*<\s*string\s*,\s*\{/

const getTypeToken = (typeName) => {
  if (RE_TYPE_PRIMITIVE.test(typeName)) {
    return TokenType.TypePrimitive
  }
  if (RE_BUILTIN_CLASS.test(typeName)) {
    return TokenType.Class
  }
  return TokenType.Type
}

const addTypeOffsets = (offsets, type, typeOffset) => {
  for (const typeMatch of type.matchAll(RE_TYPE_NAME_OR_STRING_LITERAL)) {
    if (typeMatch[0] === 'readonly' || /^['"]/.test(typeMatch[0])) {
      continue
    }
    offsets.set(typeOffset + typeMatch.index, getTypeToken(typeMatch[0]))
  }
}

const getFunctionParameterTypeOffsets = (line) => {
  const offsets = new Map()
  if (!line.includes(':')) {
    return offsets
  }
  for (const match of line.matchAll(RE_FUNCTION_PARAMETER_TYPE)) {
    const type = match[1]
    const typeOffset = match.index + match[0].lastIndexOf(type)
    for (const typeMatch of type.matchAll(RE_TYPE_NAME)) {
      if (RE_TYPE_PRIMITIVE.test(typeMatch[0])) {
        offsets.set(typeOffset + typeMatch.index, TokenType.TypePrimitive)
      }
    }
  }
  return offsets
}

const getObjectTypePrimitiveOffsets = (line) => {
  const offsets = new Map()
  const propertyTypePattern = new RegExp(
    `${IDENTIFIER_PATTERN}\\??\\s*:\\s*(${TYPE_PRIMITIVE_PATTERN})\\b`,
    'g'
  )
  for (const match of line.matchAll(propertyTypePattern)) {
    const typeOffset = match.index + match[0].lastIndexOf(match[1])
    offsets.set(typeOffset, TokenType.TypePrimitive)
  }
  return offsets
}

const getArrowFunctionTypeOffsets = (line) => {
  const offsets = new Map()
  if (!line.includes(':') || !line.includes('=>')) {
    return offsets
  }
  for (const match of line.matchAll(RE_ARROW_FUNCTION_RETURN_TYPE)) {
    const returnType = match[1]
    const returnTypeOffset = match.index + match[0].indexOf(returnType)
    addTypeOffsets(offsets, returnType, returnTypeOffset)
  }
  for (const match of line.matchAll(RE_SIMPLE_ARROW_FUNCTION)) {
    const parameters = match[1]
    const parametersOffset = match.index + match[0].indexOf(parameters)
    for (const parameterMatch of parameters.matchAll(RE_PARAMETER_TYPE)) {
      const parameterType = parameterMatch[1]
      const parameterOffset = parametersOffset + parameterMatch.index
      const parameterTypeOffset =
        parameterOffset + parameterMatch[0].indexOf(parameterType)
      addTypeOffsets(offsets, parameterType, parameterTypeOffset)
    }
    const returnType = match[2]
    if (returnType) {
      const returnTypeOffset = match.index + match[0].lastIndexOf(returnType)
      addTypeOffsets(offsets, returnType, returnTypeOffset)
    }
  }
  for (const match of line.matchAll(RE_DESTRUCTURED_ARROW_FUNCTION_TYPES)) {
    const parameterType = match[1]
    const parameterTypeOffset = match.index + match[0].indexOf(parameterType)
    addTypeOffsets(offsets, parameterType, parameterTypeOffset)
    const returnType = match[2]
    if (returnType) {
      const returnTypeOffset = match.index + match[0].lastIndexOf(returnType)
      addTypeOffsets(offsets, returnType, returnTypeOffset)
    }
  }
  return offsets
}

const getGenericTypeArgumentOffsets = (line) => {
  const offsets = new Map()
  if (!line.includes('<') || !line.includes(',')) {
    return offsets
  }
  for (const match of line.matchAll(RE_GENERIC_TYPE_ARGUMENTS)) {
    for (const argumentIndex of [1, 2]) {
      const typeArguments = match[argumentIndex]
      const typeArgumentsOffset = match.indices[argumentIndex][0]
      addTypeOffsets(offsets, typeArguments, typeArgumentsOffset)
    }
  }
  return offsets
}

export const hasArrayReturn = true
/**
 *
 * @param {string} line
 * @param {any} lineState
 * @returns
 */
export const tokenizeLine = (line, lineState) => {
  const jsx = lineState.jsx || false
  const jsxStack = (lineState.jsxStack || []).map((frame) => ({ ...frame }))
  let next = null
  let index = 0
  let tokens = []
  let token = TokenType.None
  let state = lineState.state
  // Copy the stack so the previous line's cached state stays unchanged.
  let stack = [...lineState.stack]
  let embeddedLanguage = lineState.embeddedLanguageState || ''
  let embeddedLanguageState = embeddedLanguage
  let embeddedLanguageStart = 0
  let embeddedLanguageEnd = embeddedLanguage ? line.length : 0
  let embeddedLanguageTag = ''
  let objectDepth = lineState.objectDepth || 0
  let squareBracketDepth = lineState.squareBracketDepth || 0
  let canStartObjectElement = lineState.canStartObjectElement || false
  let parenthesisDepth = lineState.parenthesisDepth || 0
  let functionParameterDepth = lineState.functionParameterDepth || 0
  let functionParameterBraceDepth = lineState.functionParameterBraceDepth || 0
  let isObjectMethodParameters = lineState.isObjectMethodParameters || false
  let isObjectMethodTypeParameters =
    lineState.isObjectMethodTypeParameters || false
  let objectMethodTypeObjectDepth = lineState.objectMethodTypeObjectDepth || 0
  let hasArrowFunctionParameterDefaultValue =
    lineState.hasArrowFunctionParameterDefaultValue || false
  let arrowFunctionParameterObjectDepth =
    lineState.arrowFunctionParameterObjectDepth || 0
  let destructuredFunctionTypeParameterDepth =
    lineState.destructuredFunctionTypeParameterDepth || 0
  let hasDestructuredFunctionTypeParameterAnnotation =
    lineState.hasDestructuredFunctionTypeParameterAnnotation || false
  let isArrowFunctionParameterObjectType =
    lineState.isArrowFunctionParameterObjectType || false
  let isArrowFunctionParameters = lineState.isArrowFunctionParameters || false
  let isAsyncArrowFunctionParameters =
    lineState.isAsyncArrowFunctionParameters || false
  let isGenericArrowFunctionParameters =
    lineState.isGenericArrowFunctionParameters || false
  let isTypeAssertion = lineState.isTypeAssertion || false
  let isMultilineArrowFunctionParameter = false
  // Grouped types are recognized only when they close on the same line.
  let parenthesizedTypeDepth = 0
  let typeArgumentDepth = 0
  // Tuple types opened on this line, such as `[...Args, ...Services]`.
  let tupleTypeDepth = 0
  const isAmbientFunctionTypeDeclaration =
    RE_AMBIENT_FUNCTION_TYPE_DECLARATION.test(line)
  let isFunctionTypeAlias =
    lineState.isFunctionTypeAlias ||
    RE_FUNCTION_TYPE_ALIAS.test(line) ||
    isAmbientFunctionTypeDeclaration
  let isReadonlyTupleType = lineState.isReadonlyTupleType || false
  const arrowFunctionTypeOffsets = getArrowFunctionTypeOffsets(line)
  const genericTypeArgumentOffsets = getGenericTypeArgumentOffsets(line)
  const functionParameterTypeOffsets = getFunctionParameterTypeOffsets(line)
  const objectTypePrimitiveOffsets = getObjectTypePrimitiveOffsets(line)
  while (index < line.length) {
    const part = line.slice(index)
    let jsxFrame = jsxStack.at(-1)
    // JSX children and attributes are not TypeScript source. Only braces resume
    // the regular tokenizer, with the enclosing JSX context saved separately.
    if (jsx && jsxFrame && jsxFrame.kind === 'element') {
      let value
      let type = TokenType.Punctuation
      if (jsxFrame.quote) {
        if (part[0] === jsxFrame.quote) {
          value = part[0]
          jsxFrame.quote = ''
        } else {
          value = part.split(jsxFrame.quote)[0]
          type = TokenType.String
        }
      } else if (part[0] === '{') {
        jsxStack.push({ kind: 'expression', depth: 0, state, stack })
        state = State.TopLevelContent
        stack = []
        value = '{'
      } else if (jsxFrame.mode === 'text') {
        if (part.startsWith('</')) {
          jsxFrame.mode = 'closing'
          value = '</'
        } else if (part[0] === '<') {
          jsxStack.push({ kind: 'element', mode: 'tag' })
          value = '<'
        } else {
          value = part.match(/^[^<{]+/)[0]
          type = TokenType.Text
        }
      } else if (part.startsWith('/>') || part[0] === '>') {
        value = part.startsWith('/>') ? '/>' : '>'
        if (value === '/>' || jsxFrame.mode === 'closing') {
          jsxStack.pop()
        } else {
          jsxFrame.mode = 'text'
        }
      } else if (part[0] === '"' || part[0] === "'") {
        value = part[0]
        jsxFrame.quote = value
      } else if ((next = part.match(RE_WHITESPACE))) {
        value = next[0]
        type = TokenType.Whitespace
      } else if ((next = part.match(/^[\w$:-]+/))) {
        value = next[0]
        type =
          jsxFrame.mode === 'attributes'
            ? TokenType.AttributeName
            : TokenType.VariableName
        if (jsxFrame.mode === 'tag') {
          jsxFrame.mode = 'attributes'
        }
      } else {
        value = part[0]
      }
      tokens.push(type, value.length)
      index += value.length
      continue
    }
    if (
      jsx &&
      (state === State.TopLevelContent || state === State.BeforeValue) &&
      !/[$\w\])]/.test(line[index - 1] || '') &&
      /^<(?:[A-Za-z_$][\w$.:\-]*(?=[\s/>]|$)|>)/.test(part) &&
      !RE_SINGLE_LINE_GENERIC_ARROW_FUNCTION.test(part) &&
      !/^<[A-Za-z_$][\w$]*\s*(?:,|=|extends\b)/.test(part)
    ) {
      jsxStack.push({ kind: 'element', mode: 'tag' })
      canStartObjectElement = false
      state = State.TopLevelContent
      tokens.push(TokenType.Punctuation, 1)
      index++
      continue
    }
    switch (state) {
      case State.TopLevelContent:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.TopLevelContent
        } else if (
          (next = part.match(RE_COLON)) &&
          RE_DESTRUCTURED_PARAMETER_END.test(line.slice(0, index)) &&
          RE_DESTRUCTURED_PARAMETER_ANNOTATION.test(part) &&
          part.includes('=>')
        ) {
          token = TokenType.Punctuation
          // Resume type parsing after a multiline destructured parameter.
          stack.push(State.TopLevelContent)
          stack.push(State.AfterArrowFunctionReturnType)
          stack.push(State.InsideMethodParameters)
          isArrowFunctionParameters = true
          state = State.BeforeType
        } else if (
          functionParameterDepth > 0 &&
          functionParameterTypeOffsets.has(index) &&
          ((!isObjectMethodParameters && functionParameterBraceDepth === 0) ||
            (isObjectMethodTypeParameters &&
              (functionParameterBraceDepth === 0 ||
                objectMethodTypeObjectDepth > 0))) &&
          (next = part.match(RE_VARIABLE_NAME))
        ) {
          token = functionParameterTypeOffsets.get(index)
          state = State.TopLevelContent
        } else if (
          isObjectMethodTypeParameters &&
          objectMethodTypeObjectDepth > 0 &&
          objectTypePrimitiveOffsets.has(index) &&
          (next = part.match(RE_VARIABLE_NAME))
        ) {
          token = objectTypePrimitiveOffsets.get(index)
          state = State.TopLevelContent
        } else if (
          arrowFunctionTypeOffsets.has(index) &&
          (next = part.match(RE_VARIABLE_NAME))
        ) {
          token = arrowFunctionTypeOffsets.get(index)
          state = State.TopLevelContent
        } else if (
          genericTypeArgumentOffsets.has(index) &&
          (next = part.match(RE_VARIABLE_NAME))
        ) {
          token = genericTypeArgumentOffsets.get(index)
          state = State.TopLevelContent
        } else if (
          (next = part.match(RE_PARAMETER_NAMED_TYPE)) &&
          (functionParameterDepth > 0 ||
            RE_PARAMETER_NAME_PREFIX.test(line.slice(0, index)))
        ) {
          token = TokenType.VariableName
          state = State.TopLevelContent
        } else if (
          objectDepth > 0 &&
          (next = part.match(RE_OBJECT_PROPERTY_TYPE))
        ) {
          token = TokenType.VariableName
          state = State.TopLevelContent
        } else if (
          isUsingDeclaration(line, index) &&
          (next = part.match(RE_USING_DECLARATION))
        ) {
          token = TokenType.Keyword
          state = State.AfterKeywordVariableDeclaration
        } else if (
          (next = part.match(RE_KEYWORD_TYPE)) &&
          (stack.includes(State.InsideBacktickString) ||
            /\breturn\b.*(?:\[|\$\{|\?|\()\s*$/.test(line.slice(0, index)))
        ) {
          token = TokenType.VariableName
          state = State.TopLevelContent
        } else if (
          (next = part.match(RE_KEYWORD)) &&
          ((next[0] === 'type' && !RE_TYPE_ALIAS_DECLARATION.test(part)) ||
            (next[0] !== 'default' &&
              next[0] !== 'this' &&
              RE_KEYWORD_PROPERTY_NAME.test(part) &&
              RE_KEYWORD_PROPERTY_PREFIX.test(line.slice(0, index))))
        ) {
          token = TokenType.VariableName
          state = State.TopLevelContent
        } else if ((next = part.match(RE_KEYWORD))) {
          switch (next[0]) {
            case 'true':
            case 'false':
            case 'null':
            case 'undefined':
              token = TokenType.LanguageConstant
              state = State.TopLevelContent
              break
            case 'import':
              token = TokenType.KeywordImport
              state = State.AfterKeywordImport
              break
            case 'export':
              token = TokenType.KeywordImport
              state = State.AfterKeywordExport
              break
            case 'from':
              token = TokenType.KeywordImport
              state = State.TopLevelContent
              break
            case 'as':
              token = TokenType.KeywordControl
              isTypeAssertion =
                RE_TYPE_ASSERTION.test(part) ||
                RE_TYPE_ASSERTION_NEXT_LINE.test(part)
              if (RE_PRIMITIVE_TYPE_ASSERTION.test(part)) {
                // A primitive assertion finishes before the following expression.
                stack.push(State.TopLevelContent)
                state = State.BeforeType
              } else {
                state = isTypeAssertion
                  ? State.BeforeType
                  : State.TopLevelContent
              }
              break
            case 'break':
            case 'case':
            case 'catch':
            case 'continue':
            case 'default':
            case 'do':
            case 'else':
            case 'finally':
            case 'for':
            case 'if':
            case 'switch':
            case 'throw':
            case 'try':
            case 'while':
              token = TokenType.KeywordControl
              state = State.TopLevelContent
              break
            case 'async':
              token = TokenType.KeywordModifier
              state = State.TopLevelContent
              break
            case 'await':
              token = TokenType.KeywordAwait
              state = State.TopLevelContent
              break
            case 'return':
              token = TokenType.KeywordReturn
              state = State.AfterKeywordReturn
              break
            case 'new':
              token = TokenType.KeywordNew
              state = State.AfterKeywordNew
              break
            case 'let':
            case 'const':
            case 'var':
              token = TokenType.Keyword
              state = State.AfterKeywordVariableDeclaration
              break
            case 'type':
              token = TokenType.Keyword
              state = State.AfterKeywordTypeDeclaration
              break
            case 'declare':
              token = TokenType.KeywordDeclare
              state = State.AfterKeywordDeclare
              break
            case 'void':
              token = TokenType.KeywordVoid
              state = State.TopLevelContent
              break
            case 'interface':
              token = TokenType.Keyword
              state = State.AfterKeywordInterface
              break
            case 'private':
            case 'protected':
            case 'readonly':
            case 'public':
            case 'override':
            case 'abstract':
            case 'static':
              token = TokenType.KeywordModifier
              state = State.TopLevelContent
              break
            case 'in':
            case 'of':
            case 'typeof':
              token = TokenType.KeywordOperator
              state = State.TopLevelContent
              break
            case 'instanceof':
              token = TokenType.KeywordOperator
              state = State.AfterKeywordInstanceOf
              break
            case 'function':
              token = TokenType.Keyword
              state = State.AfterKeywordFunction
              break
            case 'this':
              token = TokenType.KeywordThis
              state = State.TopLevelContent
              break
            case 'class':
              token = TokenType.Keyword
              state = State.AfterKeywordClass
              break
            default:
              token = TokenType.Keyword
              state = State.TopLevelContent
              break
          }
        } else if (index === 0 && (next = part.match(RE_SHEBANG))) {
          token = TokenType.Comment
          state = State.TopLevelContent
        } else if ((next = part.match(RE_BUILTIN_CLASS))) {
          token = TokenType.Class
          state = State.TopLevelContent
        } else if ((next = part.match(RE_GENERIC_FUNCTION_CALL_NAME))) {
          token = TokenType.Function
          state = State.BeforeGenericCallTypeArguments
        } else if ((next = part.match(RE_FUNCTION_CALL_NAME))) {
          token = TokenType.Function
          state = State.TopLevelContent
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = State.TopLevelContent
        } else if ((next = part.match(RE_EMBEDDED_LANGUAGE_COMMENT))) {
          token = TokenType.Comment
          embeddedLanguageTag = next[1]
          state = State.TopLevelContent
        } else if ((next = part.match(RE_SLASH))) {
          if ((next = part.match(RE_BLOCK_COMMENT_START))) {
            if (stack.includes(State.InsideReturnObjectValue)) {
              stack.push(state)
            }
            token = TokenType.Comment
            state = State.InsideBlockComment
          } else if ((next = part.match(RE_LINE_COMMENT_START))) {
            stack.push(state)
            token = TokenType.Comment
            state = State.InsideLineComment
          } else if ((next = part.match(RE_REGEX))) {
            token = TokenType.Regex
            state = State.TopLevelContent
          } else if ((next = part.match(RE_PUNCTUATION))) {
            token = TokenType.Punctuation
            state = State.TopLevelContent
          } else {
            next = part.match(RE_SLASH)
            token = TokenType.Punctuation
            state = State.TopLevelContent
          }
        } else if ((next = part.match(RE_NUMERIC_2))) {
          token = TokenType.Numeric
          state = State.TopLevelContent
        } else if ((next = part.match(RE_SPREAD_BEFORE_NEW))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if (
          stack.includes(State.InsideReturnObjectValueArray) &&
          (next = part.match(RE_COMMA))
        ) {
          token = TokenType.Punctuation
          state = State.InsideReturnObjectValue
        } else if (
          parenthesisDepth === 0 &&
          squareBracketDepth === 0 &&
          stack.at(-1) === State.InsideReturnObjectValue &&
          (next = part.match(RE_COMMA))
        ) {
          // A comma after a call such as `/x/.test(value)` starts the next
          // property of the returned object.
          token = TokenType.Punctuation
          stack.pop()
          state = State.InsideReturnObject
        } else if (
          stack.includes(State.InsideReturnObjectValueArray) &&
          (next = part.match(RE_SQUARE_CLOSE))
        ) {
          token = TokenType.Punctuation
          const arrayIndex = stack.lastIndexOf(
            State.InsideReturnObjectValueArray
          )
          if (arrayIndex !== -1) {
            stack.splice(arrayIndex, 1)
          }
          state = State.InsideReturnObjectValue
        } else if ((next = part.match(RE_PUNCTUATION))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
          if (
            next[0] === '(' &&
            RE_ARROW_FUNCTION_PARAMETERS_START.test(
              line.slice(0, index + next[0].length)
            ) &&
            /^\s*$/.test(line.slice(index + next[0].length))
          ) {
            stack.push(State.TopLevelContent)
            hasArrowFunctionParameterDefaultValue = false
            isArrowFunctionParameters = true
            isAsyncArrowFunctionParameters = /\basync\s*$/.test(
              line.slice(0, index)
            )
            isGenericArrowFunctionParameters = false
            state = State.BeforeArrowFunctionParameters
          }
          if (next[0] === '.') {
            state = State.AfterPropertyDot
          }
          if (next[0] === '{') {
            // Keep callback blocks above the enclosing returned object value.
            if (stack.includes(State.InsideReturnObjectValue)) {
              stack.push(State.TopLevelContent)
            }
            if (RE_ENDS_WITH_EQUAL.test(line.slice(0, index))) {
              state = State.InsideObject
            }
          }
          if (next[0] === '}') {
            state = stack.pop() || State.TopLevelContent
          }
        } else if ((next = part.match(RE_QUOTE_SINGLE))) {
          // Return here after the string, even inside `${}` or an object.
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideSingleQuoteString
        } else if ((next = part.match(RE_QUOTE_DOUBLE))) {
          // Return here after the string, even inside `${}` or an object.
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideDoubleQuoteString
        } else if ((next = part.match(RE_QUOTE_BACKTICK))) {
          // Return here after the string, even inside `${}` or an object.
          stack.push(state)
          token = TokenType.Punctuation
          if (embeddedLanguageTag) {
            state = State.InsideEmbeddedBacktickString
            embeddedLanguage = embeddedLanguageTag
            embeddedLanguageState = embeddedLanguageTag
            embeddedLanguageStart = index + next[0].length
            embeddedLanguageEnd = line.length
          } else {
            state = State.InsideBacktickString
          }
        } else if ((next = part.match(RE_OPERATOR))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_ANGLE_OPEN))) {
          token = TokenType.Punctuation
          if (
            RE_GENERIC_ARROW_FUNCTION_TYPE_PARAMETERS_START.test(
              line.slice(0, index + next[0].length)
            ) &&
            ((RE_GENERIC_ARROW_FUNCTION_TYPE_PARAMETERS_END.test(part) &&
              RE_UNAMBIGUOUS_GENERIC_ARROW_FUNCTION_TYPE_PARAMETERS.test(
                part
              )) ||
              RE_SINGLE_LINE_GENERIC_ARROW_FUNCTION.test(part))
          ) {
            stack.push(State.TopLevelContent)
            stack.push(State.BeforeArrowFunctionParameters)
            hasArrowFunctionParameterDefaultValue = false
            isArrowFunctionParameters = true
            isGenericArrowFunctionParameters = true
            state = State.InsideGeneric
          } else {
            state = State.TopLevelContent
          }
        } else if ((next = part.match(RE_NON_ASCII_TEXT))) {
          token = TokenType.Text
          state = State.TopLevelContent
        } else {
          // Unexpected characters, such as a stray backslash, are punctuation.
          next = [part[0]]
          token = TokenType.Punctuation
          state = State.TopLevelContent
        }
        break
      case State.InsideSingleQuoteString:
        if ((next = part.match(RE_QUOTE_SINGLE))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else if ((next = part.match(RE_STRING_SINGLE_QUOTE_CONTENT))) {
          token = TokenType.String
          state = State.InsideSingleQuoteString
        } else if ((next = part.match(RE_ESCAPE))) {
          token = TokenType.String
          state = State.InsideSingleQuoteString
        } else {
          throw new Error('no')
        }
        break
      case State.InsideDoubleQuoteString:
        if ((next = part.match(RE_QUOTE_DOUBLE))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else if ((next = part.match(RE_STRING_DOUBLE_QUOTE_CONTENT))) {
          token = TokenType.String
          state = State.InsideDoubleQuoteString
        } else if ((next = part.match(RE_ESCAPE))) {
          token = TokenType.String
          state = State.InsideDoubleQuoteString
        } else {
          throw new Error('no')
        }
        break
      case State.AfterKeywordVariableDeclaration:
        // A return statement starts new code even if a declaration is unfinished.
        if (/^return\b/.test(part)) {
          state = State.TopLevelContent
          continue
        }
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterKeywordVariableDeclaration
        } else if ((next = part.match(RE_COLON))) {
          token = TokenType.Punctuation
          if (
            stack.at(-1) === State.AfterTypeExpression &&
            RE_PARENTHESIZED_FUNCTION_ARRAY_TYPE.test(part.slice(1).trimStart())
          ) {
            // A previous type expression cannot continue into this declaration.
            while (stack.at(-1) === State.AfterTypeExpression) {
              stack.pop()
            }
          }
          state = State.BeforeType
        } else if ((next = part.match(RE_KEYWORD_ENUM))) {
          token = TokenType.Keyword
          state = State.AfterKeywordEnum
        } else if ((next = part.match(RE_KEYWORD_IN))) {
          token = TokenType.KeywordOperator
          state = State.TopLevelContent
        } else if ((next = part.match(RE_KEYWORD_OF))) {
          token = TokenType.KeywordOperator
          state = State.TopLevelContent
        } else if ((next = part.match(RE_PARENTHESIZED_AWAIT_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = State.AfterKeywordVariableDeclaration
        } else if (
          (next =
            part.match(RE_FUNCTION_CALL_NAME) ||
            part.match(RE_GENERIC_ARROW_FUNCTION_NAME)) &&
          isParenthesizedFunctionDeclaration(line, index)
        ) {
          token = TokenType.FunctionName
          state = State.AfterKeywordVariableDeclaration
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = State.AfterKeywordVariableDeclaration
        } else if ((next = part.match(RE_EQUAL))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_CURLY_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideObjectDestructuring
        } else if ((next = part.match(RE_DOT))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_SEMICOLON))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_COMMA))) {
          token = TokenType.Punctuation
          state = State.AfterKeywordVariableDeclaration
        } else if ((next = part.match(RE_PUNCTUATION))) {
          token = TokenType.Punctuation
          state = State.AfterKeywordVariableDeclaration
        } else if ((next = part.match(RE_QUOTE_DOUBLE))) {
          token = TokenType.Punctuation
          state = State.InsideDoubleQuoteString
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_EXCLAMATION_MARK))) {
          token = TokenType.Punctuation
          state = State.AfterVariableName
        } else if ((next = part.match(RE_NUMERIC))) {
          token = TokenType.Numeric
          state = State.TopLevelContent
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
          state = State.AfterKeywordVariableDeclaration
        } else {
          state = State.TopLevelContent
          continue
        }
        break
      case State.AfterKeywordTypeDeclaration:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterKeywordTypeDeclaration
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.Type
          state = State.AfterKeywordTypeDeclaration
        } else if ((next = part.match(RE_ANGLE_OPEN))) {
          stack.push(State.AfterKeywordTypeDeclaration)
          token = TokenType.Punctuation
          state = State.InsideGeneric
        } else if ((next = part.match(RE_EQUAL))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_COLON))) {
          token = TokenType.Punctuation
          state = State.AfterKeywordTypeDeclaration
        } else if ((next = part.match(RE_SEMICOLON))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else if ((next = part.match(RE_ANYTHING_UNTIL_END))) {
          token = TokenType.Text
          state = stack.pop() || State.TopLevelContent
        } else {
          part
          throw new Error('no')
        }
        break
      case State.BeforeType:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.BeforeType
        } else if ((next = part.match(RE_KEYWORD_CONST))) {
          token = TokenType.KeywordModifier
          state = State.TopLevelContent
        } else if ((next = part.match(RE_TYPE_PRIMITIVE))) {
          token = TokenType.TypePrimitive
          state =
            parenthesizedTypeDepth > 0 ||
            typeArgumentDepth > 0 ||
            stack.at(-1) === State.AfterArrowFunctionReturnType ||
            stack.at(-1) === State.AfterParenthesizedType ||
            // A primitive parameter type in an ambient function declaration keeps
            // the parameter list frame for the next parameter and `=>`.
            (isAmbientFunctionTypeDeclaration &&
              parenthesisDepth > 0 &&
              stack.at(-1) === State.AfterTypeExpression &&
              stack.at(-2) !== State.AfterTypeExpression) ||
            (isGenericArrowFunctionParameters &&
              stack.at(-1) === State.InsideMethodParameters)
              ? State.AfterType
              : stack.pop() || State.AfterType
        } else if ((next = part.match(RE_BUILTIN_CLASS))) {
          token = TokenType.Class
          state = State.AfterType
        } else if ((next = part.match(RE_KEYWORD_TYPE_OF))) {
          stack.push(
            RE_INLINE_GENERIC_TYPE_QUERY.test(line) ||
              typeArgumentDepth > 0 ||
              parenthesizedTypeDepth > 0 ||
              /^typeof\s+[\w$.]+\s*(?:\[|=(?!>))/.test(part)
              ? State.AfterType
              : state
          )
          token = TokenType.KeywordOperator
          state = RE_PROPERTY_TYPE_QUERY.test(line)
            ? State.AfterKeywordPropertyTypeOf
            : State.AfterKeywordTypeOf
        } else if ((next = part.match(RE_KEYWORD_READONLY))) {
          token = TokenType.KeywordModifier
          state = State.BeforeType
        } else if ((next = part.match(RE_TYPE_OPERATOR))) {
          token = TokenType.KeywordOperator
          state = State.BeforeType
        } else if ((next = part.match(/^this\b(?!\s*\??:)/))) {
          // The polymorphic `this` type, such as `): this;`.
          token = TokenType.KeywordThis
          state = State.AfterType
        } else if ((next = part.match(RE_KEYWORD_EXTENDS))) {
          token = TokenType.KeywordOperator
          state = State.BeforeType
          stack.push(state)
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.Type
          state = State.AfterType
        } else if ((next = part.match(RE_SEMICOLON))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else if ((next = part.match(RE_ROUND_OPEN))) {
          token = TokenType.Punctuation
          if (
            RE_PARENTHESIZED_FUNCTION_ARRAY_TYPE.test(part) ||
            RE_PARENTHESIZED_UNION_ARRAY.test(part) ||
            (stack.at(-1) === State.InsideMethodParameters &&
              RE_PARENTHESIZED_UNION_ARRAY_WITH_COMPLEX_MEMBERS.test(part)) ||
            (RE_READONLY_PARENTHESIZED_ARRAY_START.test(line.slice(0, index)) &&
              (RE_PARENTHESIZED_UNION_ARRAY_WITH_COMPLEX_MEMBERS.test(part) ||
                /^\(\s*$/.test(part)))
          ) {
            // Keep the enclosing type state until the matching parenthesis.
            state = State.BeforeType
            stack.push(State.AfterParenthesizedType)
          } else if (!isFunctionTypeAlias && isParenthesizedTypeStart(part)) {
            // A grouped type such as `(keyof T)[]` or `(A | B)[]`.
            parenthesizedTypeDepth++
            state = State.BeforeType
          } else if (
            (stack.at(-1) === State.AfterParenthesizedType ||
              (stack.at(-1) === State.InsideMethodParameters &&
                stack.at(-2) === State.InsideTypeObject)) &&
            RE_INLINE_FUNCTION_TYPE.test(part)
          ) {
            state = State.InsideMethodParameters
          } else {
            state = State.InsideTypeExpression
            stack.push(State.AfterTypeExpression)
          }
        } else if ((next = part.match(RE_ARROW))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_ROUND_CLOSE))) {
          token = TokenType.Punctuation
          if (parenthesizedTypeDepth > 0) {
            parenthesizedTypeDepth--
            state = State.AfterType
          } else if (stack.at(-1) === State.AfterParenthesizedType) {
            stack.pop()
            state = State.AfterType
          } else {
            state = State.TopLevelContent
          }
        } else if ((next = part.match(RE_COLON))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_NUMERIC))) {
          token = TokenType.Numeric
          state = State.AfterType
        } else if ((next = part.match(RE_CURLY_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideTypeObject
        } else if (
          isTypeAssertion &&
          stack.at(-1) === State.InsideTypeObject &&
          (next = part.match(RE_CURLY_CLOSE))
        ) {
          token = TokenType.Punctuation
          stack.pop()
          state = stack.pop() || State.TopLevelContent
          isTypeAssertion = false
        } else if ((next = part.match(RE_QUOTE_SINGLE))) {
          stack.push(State.AfterType)
          token = TokenType.Punctuation
          state = State.InsideSingleQuoteString
        } else if ((next = part.match(RE_QUOTE_DOUBLE))) {
          stack.push(State.AfterType)
          token = TokenType.Punctuation
          state = State.InsideDoubleQuoteString
        } else if ((next = part.match(RE_QUOTE_BACKTICK))) {
          // Template literal types, such as `${Prefix}-${string}`.
          stack.push(State.AfterType)
          token = TokenType.Punctuation
          state = State.InsideBacktickString
        } else if ((next = part.match(RE_SQUARE_CLOSE))) {
          token = TokenType.Punctuation
          state = State.AfterType
          if (tupleTypeDepth > 0) {
            tupleTypeDepth--
          }
        } else if ((next = part.match(RE_SPREAD))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if (
          /^\.[\#\$a-zA-Z\_]/.test(part) &&
          (next = part.match(RE_DOT))
        ) {
          // A qualified type query, such as `typeof tls.checkServerIdentity`.
          token = TokenType.Punctuation
          stack.push(State.AfterType)
          state = State.BeforePropertyAccess
        } else if ((next = part.match(RE_VERTICAL_LINE))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if (
          RE_GENERIC_FUNCTION_TYPE_ALIAS_START.test(line.slice(0, index)) &&
          (next = part.match(RE_ANGLE_OPEN))
        ) {
          token = TokenType.Punctuation
          isFunctionTypeAlias = true
          stack.push(state)
          state = State.InsideGeneric
        } else if (
          stack.at(-1) === State.InsideTypeObject &&
          (next = part.match(RE_ANGLE_OPEN))
        ) {
          // Generic function-valued object members continue like named methods.
          token = TokenType.Punctuation
          stack.push(State.AfterMethodName)
          state = State.InsideGeneric
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
          state = State.BeforeType
        } else if ((next = part.match(RE_NUMERIC))) {
          token = TokenType.Numeric
          state = State.AfterType
        } else if ((next = part.match(RE_NUMERIC_2))) {
          token = TokenType.Numeric
          state = State.AfterType
        } else if ((next = part.match(RE_SQUARE_OPEN))) {
          token = TokenType.Punctuation
          state =
            stack.at(-1) === State.AfterParenthesizedType
              ? State.AfterType
              : State.BeforeType
          if (state === State.BeforeType) {
            tupleTypeDepth++
          }
        } else if ((next = part.match(RE_CURLY_CLOSE))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else if ((next = part.match(RE_QUESTION_MARK))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_ANYTHING_UNTIL_END))) {
          token = TokenType.Text
          state = State.TopLevelContent
        } else {
          part
          throw new Error('no')
        }
        break
      case State.InsideTypeExpression:
        if ((next = part.match(RE_ROUND_CLOSE))) {
          token = TokenType.Punctuation
          state = State.AfterTypeExpression
          if (
            isReadonlyTupleType &&
            stack.at(-1) === State.AfterTypeExpression
          ) {
            stack.pop()
            if (stack.length === 0) {
              // Resume ordinary type parsing for suffixes and the next declaration.
              isReadonlyTupleType = false
              state = State.AfterType
            }
          }
        } else if ((next = part.match(RE_ANGLE_OPEN))) {
          stack.push(State.InsideTypeExpression)
          token = TokenType.Punctuation
          state = State.InsideGeneric
        } else if ((next = part.match(RE_KEYWORD_READONLY))) {
          token = TokenType.KeywordModifier
          isReadonlyTupleType = /^\s*\[/.test(part.slice(next[0].length))
          state = State.InsideTypeExpression
        } else if (
          isReadonlyTupleType &&
          (next = part.match(RE_TYPE_PRIMITIVE))
        ) {
          token = TokenType.TypePrimitive
          state = State.InsideTypeExpression
        } else if (
          isReadonlyTupleType &&
          (next = part.match(RE_VARIABLE_NAME))
        ) {
          token = TokenType.Type
          state = State.InsideTypeExpression
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = State.AfterVariableName
        } else if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.InsideTypeExpression
        } else if ((next = part.match(RE_PUNCTUATION))) {
          token = TokenType.Punctuation
          state = State.InsideTypeExpression
        } else if ((next = part.match(RE_SQUARE_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideTypeExpression
        } else if ((next = part.match(RE_SQUARE_CLOSE))) {
          token = TokenType.Punctuation
          state = State.InsideTypeExpression
        } else if ((next = part.match(RE_VERTICAL_LINE))) {
          token = TokenType.Punctuation
          state = State.InsideTypeExpression
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
          state = State.InsideTypeExpression
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_QUOTE_SINGLE))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideSingleQuoteString
        } else if ((next = part.match(RE_QUOTE_DOUBLE))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideDoubleQuoteString
        } else if ((next = part.match(RE_QUOTE_BACKTICK))) {
          // Template literal types, such as `${string}-${string}`.
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideBacktickString
        } else if ((next = part.match(RE_OPERATOR))) {
          token = TokenType.Punctuation
          state = State.InsideTypeExpression
        } else if ((next = part.match(RE_NUMERIC_2))) {
          token = TokenType.Numeric
          state = State.InsideTypeExpression
        } else {
          throw new Error('no')
        }
        break
      case State.InsideGeneric:
        if ((next = part.match(RE_ANGLE_OPEN))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideGeneric
        } else if (
          isAmbientFunctionTypeDeclaration &&
          (next = part.match(RE_ROUND_OPEN))
        ) {
          // Function types can appear as generic arguments, such as
          // Record<string, (...args: any[]) => any>.
          stack.push(State.InsideGeneric)
          token = TokenType.Punctuation
          state = State.InsideMethodParameters
        } else if (
          RE_READONLY_MAP_TYPE_OBJECT_ARGUMENT.test(
            line.slice(0, index) + part
          ) &&
          (next = part.match(RE_CURLY_OPEN))
        ) {
          stack.push(State.InsideGeneric)
          token = TokenType.Punctuation
          state = State.InsideTypeObject
        } else if ((next = part.match(RE_ARROW))) {
          token = TokenType.Punctuation
          state = State.InsideGeneric
        } else if ((next = part.match(RE_ANGLE_CLOSE))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else if ((next = part.match(RE_KEYWORD_NEW))) {
          token = TokenType.KeywordNew
        } else if ((next = part.match(RE_KEYWORD_TYPE_OF))) {
          stack.push(state)
          token = TokenType.KeywordOperator
          state = State.AfterKeywordTypeOf
        } else if (
          RE_GENERIC_MEMBER_PREFIX.test(line.slice(0, index)) &&
          (next = part.match(RE_GENERIC_MEMBER_NAME))
        ) {
          token = TokenType.VariableName
        } else if ((next = part.match(RE_BUILTIN_CLASS))) {
          token = TokenType.Class
          state = State.InsideGeneric
        } else if ((next = part.match(RE_TYPE_PRIMITIVE))) {
          token = TokenType.TypePrimitive
          state = State.InsideGeneric
        } else if ((next = part.match(RE_KEYWORD_EXTENDS))) {
          token = TokenType.KeywordOperator
          state = State.InsideGeneric
        } else if ((next = part.match(RE_KEYWORD_KEYOF))) {
          token = TokenType.KeywordOperator
          state = State.InsideGeneric
        } else if ((next = part.match(RE_KEYWORD_TYPE_PARAMETER_MODIFIER))) {
          token = TokenType.KeywordModifier
          state = State.InsideGeneric
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.Type
          state = State.InsideGeneric
        } else if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.InsideGeneric
        } else if ((next = part.match(RE_PUNCTUATION))) {
          token = TokenType.Punctuation
          state = State.InsideGeneric
        } else if ((next = part.match(RE_VERTICAL_LINE))) {
          token = TokenType.Punctuation
          state = State.InsideGeneric
        } else if ((next = part.match(RE_AMPERSAND))) {
          token = TokenType.Punctuation
          state = State.InsideGeneric
        } else if ((next = part.match(RE_QUESTION_MARK))) {
          token = TokenType.Punctuation
          state = State.InsideGeneric
        } else if ((next = part.match(RE_QUOTE_SINGLE))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideSingleQuoteString
        } else if ((next = part.match(RE_QUOTE_DOUBLE))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideDoubleQuoteString
        } else if ((next = part.match(RE_NUMERIC_2))) {
          token = TokenType.Numeric
          state = State.InsideGeneric
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
          state = State.InsideGeneric
        } else if ((next = part.match(RE_QUOTE_BACKTICK))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideBacktickString
        } else if ((next = part.match(RE_OPERATOR))) {
          token = TokenType.Punctuation
          state = State.InsideGeneric
        } else {
          throw new Error('no')
        }
        break
      case State.AfterTypeExpression:
        if (
          stack.at(-1) !== State.AfterTypeExpression &&
          (next = part.match(RE_QUESTION_MARK)) &&
          !RE_QUESTION_MARK_COLON.test(part)
        ) {
          // The true branch of a multiline conditional type.
          token = TokenType.Punctuation
          stack.push(State.AfterTypeExpression)
          state = State.BeforeType
        } else if (
          (next = part.match(RE_AMPERSAND)) ||
          (next = part.match(RE_VERTICAL_LINE))
        ) {
          // An intersection or union after a grouped type.
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if (
          line.slice(0, index).trim() === '' &&
          stack.at(-1) !== State.AfterTypeExpression &&
          (next = part.match(RE_COLON))
        ) {
          // The false branch of a multiline conditional type.
          token = TokenType.Punctuation
          stack.push(State.AfterTypeExpression)
          state = State.BeforeType
        } else if ((next = part.match(RE_SEMICOLON))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if (isReadonlyTupleType && (next = part.match(RE_SQUARE_OPEN))) {
          token = TokenType.Punctuation
          state = State.AfterTypeExpression
        } else if (
          isReadonlyTupleType &&
          (next = part.match(RE_SQUARE_CLOSE))
        ) {
          token = TokenType.Punctuation
          state = State.AfterTypeExpression
        } else if (isReadonlyTupleType && (next = part.match(RE_COMMA))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
          isReadonlyTupleType = false
        } else if ((next = part.match(RE_ARROW))) {
          token = TokenType.Punctuation
          if (!isAmbientFunctionTypeDeclaration) {
            isFunctionTypeAlias = false
          }
          if (
            stack.at(-1) === State.AfterTypeExpression &&
            (stack.at(-2) === State.InsideTypeObject ||
              (isGenericArrowFunctionParameters &&
                stack.at(-2) === State.InsideMethodParameters))
          ) {
            // Resume the enclosing parameter or property after the function type.
            stack.pop()
          }
          state = State.BeforeType
        } else if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterTypeExpression
        } else if ((next = part.match(RE_COMMA))) {
          token = TokenType.Punctuation
          state = State.InsideTypeExpression
        } else if ((next = part.match(RE_ROUND_CLOSE))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.AfterTypeExpression
          if (
            state === State.InsideMethodParameters &&
            RE_FUNCTION_PARAMETER_END.test(part)
          ) {
            // The outer parameter list has already consumed its closing parenthesis.
            state = State.AfterMethodParameters
          }
        } else if ((next = part.match(RE_CURLY_CLOSE))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else if ((next = part.match(RE_KEYWORD))) {
          token = TokenType.Keyword
          state = State.TopLevelContent
        } else if ((next = part.match(RE_PUNCTUATION))) {
          token = TokenType.Punctuation
          state = State.InsideTypeExpression
        } else if ((next = part.match(RE_SQUARE_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideTypeExpression
        } else if ((next = part.match(RE_SQUARE_CLOSE))) {
          token = TokenType.Punctuation
          state = State.InsideTypeExpression
        } else if ((next = part.match(RE_VERTICAL_LINE))) {
          token = TokenType.Punctuation
          state = State.InsideTypeExpression
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
          state = State.AfterTypeExpression
        } else if (
          isFunctionTypeAlias &&
          (next = part.match(RE_VARIABLE_NAME))
        ) {
          token = TokenType.VariableName
          state = State.AfterVariableName
        } else if ((next = part.match(RE_ANYTHING_UNTIL_END))) {
          token = TokenType.Text
          state = State.TopLevelContent
        } else {
          part
          throw new Error('no')
        }
        break
      case State.AfterVariableName:
        if ((next = part.match(RE_COLON))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if (
          stack.at(-1) === State.AfterTypeExpression &&
          (next = part.match(RE_KEYWORD_EXTENDS))
        ) {
          // Conditional type inside a grouped type.
          token = TokenType.KeywordOperator
          state = State.BeforeType
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
          state = State.AfterVariableName
        } else if (
          stack.at(-1) === State.AfterTypeExpression &&
          (next = part.match(RE_ANGLE_OPEN))
        ) {
          // Type arguments inside a grouped type, such as `(IsUnknown<T> ...`.
          token = TokenType.Punctuation
          stack.push(State.AfterType)
          state = State.InsideGeneric
        } else if ((next = part.match(RE_QUESTION_MARK_COLON))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_EXLAMATION_MARK_COLON))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterVariableName
        } else if ((next = part.match(RE_AMPERSAND))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_QUESTION_MARK_COLON))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_CURLY_OPEN))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_QUOTE_SINGLE))) {
          token = TokenType.Punctuation
          state = State.InsideSingleQuoteString
        } else if ((next = part.match(RE_PUNCTUATION))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_ANYTHING_UNTIL_END))) {
          token = TokenType.Text
          state = State.TopLevelContent
        } else {
          tokens
          part
          throw new Error('no')
        }
        break
      case State.AfterType:
        if (
          (RE_CURLY_CLOSE.test(part) &&
            stack.findLast((entry) => entry !== State.AfterType) ===
              State.InsideTypeObject) ||
          (RE_ROUND_CLOSE.test(part) &&
            stack.findLast((entry) => entry !== State.AfterType) ===
              State.AfterParenthesizedType)
        ) {
          // Finish array and indexed-access suffixes before closing the type.
          while (stack.at(-1) === State.AfterType) {
            stack.pop()
          }
        }
        if ((next = part.match(RE_SEMICOLON))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else if (
          isTypeAssertion &&
          stack.at(-1) === State.InsideTypeObject &&
          RE_CURLY_CLOSE.test(part)
        ) {
          state = stack.pop()
          continue
        } else if (isTypeAssertion && (next = part.match(RE_KEYWORD_EXTENDS))) {
          token = TokenType.KeywordOperator
          state = State.BeforeType
        } else if (isTypeAssertion && (next = part.match(RE_QUESTION_MARK))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterType
        } else if (
          stack.at(-1) === State.InsideTypeObject &&
          (next = part.match(RE_CURLY_CLOSE))
        ) {
          token = TokenType.Punctuation
          stack.pop()
          state = State.AfterType
        } else if (
          stack.includes(State.AfterArrowFunctionReturnType) &&
          (next = part.match(RE_ARROW))
        ) {
          token = TokenType.Punctuation
          const returnTypeIndex = stack.lastIndexOf(
            State.AfterArrowFunctionReturnType
          )
          stack.length = returnTypeIndex
          state = stack.pop() || State.TopLevelContent
          hasArrowFunctionParameterDefaultValue = false
          isArrowFunctionParameters = false
          isAsyncArrowFunctionParameters = false
          isGenericArrowFunctionParameters = false
        } else if (
          isArrowFunctionParameters &&
          stack.at(-1) === State.InsideMethodParameters &&
          (next = part.match(RE_PARAMETER_DEFAULT_EQUAL))
        ) {
          token = TokenType.Punctuation
          stack.pop()
          hasArrowFunctionParameterDefaultValue = true
          state = State.InsideMethodParameterDefaultValue
        } else if (
          stack.at(-1) === State.AfterTypeExpression &&
          (next = part.match(RE_ARROW))
        ) {
          // The return type of a function type inside type arguments, such as
          // `=> unknown` in Record<string, (a: string) => unknown>.
          token = TokenType.Punctuation
          stack.pop()
          state = State.BeforeType
        } else if ((next = part.match(RE_EQUAL))) {
          token = TokenType.Punctuation
          // Array type suffixes push an AfterType state for each [] pair.
          while (stack.at(-1) === State.AfterType) {
            stack.pop()
          }
          state = stack.pop() || State.TopLevelContent
          if (state === State.InsideClass) {
            // A class property initializer is an expression.
            state = State.TopLevelContent
          }
        } else if ((next = part.match(RE_QUESTION_MARK_COLON))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_COLON))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_QUESTION_MARK))) {
          // Conditional types, such as `T extends string ? A : B`.
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if (
          parenthesizedTypeDepth > 0 &&
          (next = part.match(RE_ROUND_CLOSE))
        ) {
          token = TokenType.Punctuation
          parenthesizedTypeDepth--
          state = State.AfterType
        } else if ((next = part.match(RE_ROUND_CLOSE))) {
          token = TokenType.Punctuation
          // An array parameter leaves an AfterType marker on the stack. Discard
          // it before closing the containing function parameter list.
          if (
            stack.at(-1) === State.AfterType &&
            stack.at(-2) === State.InsideMethodParameters
          ) {
            stack.pop()
          }
          if (
            isTypeAssertion &&
            stack.every((entry) => entry === State.AfterType)
          ) {
            stack.length = 0
            isTypeAssertion = false
            state = State.TopLevelContent
          } else if (stack.at(-1) === State.AfterParenthesizedType) {
            stack.pop()
            state = State.AfterType
          } else if (
            hasDestructuredFunctionTypeParameterAnnotation &&
            stack.at(-1) === State.InsideTypeObject
          ) {
            hasDestructuredFunctionTypeParameterAnnotation = false
            state = State.AfterMethodParameters
          } else if (
            stack.at(-1) === State.InsideMethodParameters &&
            (isGenericArrowFunctionParameters ||
              RE_FUNCTION_PARAMETER_END.test(part) ||
              (stack.at(-2) === State.InsideTypeObject && /^\)\s*:/.test(part)))
          ) {
            stack.pop()
            state = State.AfterMethodParameters
          } else {
            state = stack.pop() || State.BeforeType
          }
        } else if ((next = part.match(RE_COMMA))) {
          token = TokenType.Punctuation
          if (
            parenthesizedTypeDepth > 0 ||
            (typeArgumentDepth > 0 &&
              stack.at(-1) !== State.AfterTypeExpression) ||
            tupleTypeDepth > 0 ||
            RE_COMMA_BEFORE_READONLY_PARENTHESIZED_ARRAY.test(part) ||
            (squareBracketDepth > 0 &&
              stack.at(-1) === State.AfterParenthesizedType)
          ) {
            state = State.BeforeType
          } else if (
            isArrowFunctionParameters &&
            stack.at(-1) === State.AfterTypeExpression &&
            stack.at(-2) === State.InsideMethodParameters
          ) {
            stack.pop()
            state = stack.pop() || State.TopLevelContent
          } else if (
            stack.at(-1) === State.AfterTypeExpression &&
            (isFunctionTypeAlias || typeArgumentDepth > 0)
          ) {
            // Keep the closing-parenthesis state while parsing the next parameter.
            state = State.InsideTypeExpression
          } else if (
            stack.at(-1) === State.AfterType &&
            stack.at(-2) === State.InsideMethodParameters &&
            /\]\s*$/.test(line.slice(0, index))
          ) {
            // Discard an array suffix marker before the next parameter.
            stack.pop()
            state = stack.pop() || State.TopLevelContent
          } else {
            state = stack.pop() || State.TopLevelContent
          }
        } else if ((next = part.match(RE_SPREAD))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_DOT))) {
          token = TokenType.Punctuation
          // Continue the type after a qualified name like `N.Node<T>[]`.
          stack.push(State.AfterType)
          state = State.BeforePropertyAccess
        } else if ((next = part.match(RE_SQUARE_OPEN))) {
          token = TokenType.Punctuation
          state = State.AfterType
          if (
            !isArrowFunctionParameters ||
            (stack.at(-1) !== State.InsideMethodParameters &&
              stack.at(-1) !== State.AfterArrowFunctionReturnType)
          ) {
            stack.push(State.AfterType)
          }
        } else if ((next = part.match(RE_SQUARE_CLOSE))) {
          token = TokenType.Punctuation
          state = State.AfterType
          if (
            isAmbientFunctionTypeDeclaration &&
            stack.at(-1) === State.AfterType
          ) {
            // Close the array suffix pushed by `[`.
            stack.pop()
          }
          if (tupleTypeDepth > 0) {
            tupleTypeDepth--
          }
        } else if ((next = part.match(RE_VERTICAL_LINE))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_ANGLE_OPEN))) {
          token = TokenType.Punctuation
          state =
            isAmbientFunctionTypeDeclaration ||
            stack.at(-1) === State.AfterParenthesizedType ||
            isGenericArrowFunctionParameters ||
            (isAsyncArrowFunctionParameters &&
              (stack.at(-1) === State.InsideMethodParameters ||
                stack.at(-1) === State.AfterArrowFunctionReturnType)) ||
            RE_READONLY_MAP_TYPE_OBJECT_ARGUMENT.test(
              line.slice(0, index) + part
            ) ||
            (line.slice(index + part.length).trim() === '' &&
              /\bRecord\s*<$/.test(line.slice(0, index) + part))
              ? State.InsideGeneric
              : State.BeforeType
          if (state === State.BeforeType && hasClosingTypeArguments(part)) {
            // Keep commas and primitives inside `Record<string, T[]>`.
            typeArgumentDepth++
            stack.push(State.TypeArgumentsMarker)
          } else {
            stack.push(State.AfterType)
          }
        } else if ((next = part.match(RE_TYPE_PRIMITIVE))) {
          token = TokenType.TypePrimitive
          state = State.AfterType
        } else if ((next = part.match(RE_NUMERIC))) {
          token = TokenType.Numeric
          state = State.AfterType
        } else if ((next = part.match(RE_KEYWORD_EXTENDS))) {
          token = TokenType.KeywordOperator
          state = State.BeforeType
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.Type
          state = State.AfterType
        } else if ((next = part.match(RE_ANGLE_CLOSE))) {
          token = TokenType.Punctuation
          if (typeArgumentDepth > 0) {
            typeArgumentDepth--
            // Drop array suffix markers from inside the type arguments.
            while (stack.at(-1) === State.AfterType) {
              stack.pop()
            }
            if (stack.at(-1) === State.TypeArgumentsMarker) {
              stack.pop()
            }
            state = State.AfterType
          } else if (
            isArrowFunctionParameters &&
            stack.at(-1) === State.AfterTypeExpression &&
            stack.at(-2) === State.InsideMethodParameters
          ) {
            state = State.AfterType
          } else if (stack.at(-1) === State.AfterParenthesizedType) {
            // Keep the enclosing parenthesized array marker while closing a
            // generic type argument inside its union.
            state = State.AfterType
          } else {
            state =
              stack.at(-1) === State.AfterArrowFunctionReturnType
                ? State.AfterType
                : stack.pop() || State.AfterType
          }
        } else if ((next = part.match(RE_CURLY_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideTypeObject
        } else if ((next = part.match(RE_QUOTE_SINGLE))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideSingleQuoteString
        } else if ((next = part.match(RE_QUOTE_BACKTICK))) {
          // Template literal types after `extends`, such as `${infer K}.x`.
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideBacktickString
        } else if (
          (isTypeAssertion || squareBracketDepth > 0) &&
          (next = part.match(RE_QUOTE_DOUBLE))
        ) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideDoubleQuoteString
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
          state = State.AfterType
        } else if ((next = part.match(RE_AMPERSAND))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_ANYTHING_BUT_SEMICOLON_UNTIL_END))) {
          token = TokenType.Text
          state = State.AfterType
        } else if ((next = part.match(RE_ANYTHING_UNTIL_END))) {
          token = TokenType.Text
          state = State.TopLevelContent
        } else {
          // stack.push(State.AfterType)
          part
          throw new Error('no')
        }
        break
      case State.AfterTypeAfterNewLine:
        if (RE_ANGLE_CLOSE.test(part)) {
          state = State.AfterType
          continue
        } else if (
          // A type query can continue with conditional branches on later lines.
          stack.at(-1) === State.BeforeType &&
          ((next = part.match(RE_QUESTION_MARK)) ||
            (next = part.match(RE_COLON)))
        ) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if (
          isUsingDeclaration(line, index) &&
          (next = part.match(RE_USING_DECLARATION))
        ) {
          token = TokenType.Keyword
          state = State.AfterKeywordVariableDeclaration
        } else if ((next = part.match(RE_KEYWORD))) {
          switch (next[0]) {
            case 'true':
            case 'false':
            case 'null':
            case 'undefined':
              token = TokenType.LanguageConstant
              state = State.TopLevelContent
              break
            case 'import':
              token = TokenType.KeywordImport
              state = State.AfterKeywordImport
              break
            case 'export':
              token = TokenType.KeywordImport
              state = State.AfterKeywordExport
              break
            case 'from':
              token = TokenType.KeywordImport
              state = State.TopLevelContent
              break
            case 'as':
              token = TokenType.KeywordControl
              isTypeAssertion =
                RE_TYPE_ASSERTION.test(part) ||
                RE_TYPE_ASSERTION_NEXT_LINE.test(part)
              if (RE_PRIMITIVE_TYPE_ASSERTION.test(part)) {
                // A primitive assertion finishes before the following expression.
                stack.push(State.TopLevelContent)
                state = State.BeforeType
              } else {
                state = isTypeAssertion
                  ? State.BeforeType
                  : State.TopLevelContent
              }
              break
            case 'break':
            case 'case':
            case 'catch':
            case 'continue':
            case 'default':
            case 'do':
            case 'else':
            case 'finally':
            case 'for':
            case 'if':
            case 'switch':
            case 'throw':
            case 'try':
            case 'while':
              // A control statement ends the preceding type. Its block must
              // not restore an array or generic type suffix when it closes.
              while (stack.at(-1) === State.AfterType) {
                stack.pop()
              }
              token = TokenType.KeywordControl
              state = State.TopLevelContent
              break
            case 'async':
              token = TokenType.KeywordModifier
              state = State.TopLevelContent
              break
            case 'await':
              token = TokenType.KeywordAwait
              state = State.TopLevelContent
              break
            case 'return':
              token = TokenType.KeywordReturn
              state = State.TopLevelContent
              break
            case 'new':
              token = TokenType.KeywordNew
              state = State.TopLevelContent
              break
            case 'let':
            case 'const':
            case 'var':
              // A new declaration ends the previous line's type annotation. Its
              // array suffix markers must not leak into the following statements.
              while (stack.at(-1) === State.AfterType) {
                stack.pop()
              }
              token = TokenType.Keyword
              state = State.AfterKeywordVariableDeclaration
              break
            case 'type':
              token = TokenType.Keyword
              state = State.AfterKeywordTypeDeclaration
              break
            case 'declare':
              token = TokenType.KeywordDeclare
              state = State.AfterKeywordDeclare
              break
            case 'void':
              token = TokenType.KeywordVoid
              state = State.TopLevelContent
              break
            case 'interface':
              token = TokenType.Keyword
              state = State.AfterKeywordInterface
              break
            case 'private':
            case 'protected':
            case 'readonly':
            case 'public':
            case 'override':
            case 'abstract':
              token = TokenType.KeywordModifier
              state = State.TopLevelContent
              break
            case 'in':
            case 'of':
            case 'typeof':
            case 'instanceof':
              token = TokenType.KeywordOperator
              state = State.TopLevelContent
              break
            case 'instanceof':
              token = TokenType.KeywordOperator
              state = State.AfterKeywordInstanceOf
              break
            case 'function':
              token = TokenType.Keyword
              state = State.AfterKeywordFunction
              break
            case 'this':
              token = TokenType.KeywordThis
              state = State.TopLevelContent
              break
            case 'class':
              token = TokenType.Keyword
              state = State.AfterKeywordClass
              break
            default:
              token = TokenType.Keyword
              state = State.TopLevelContent
              break
          }
        } else if ((next = part.match(RE_ROUND_OPEN))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else if ((next = part.match(RE_SEMICOLON))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterTypeAfterNewLine
        } else if ((next = part.match(RE_EQUAL))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_VERTICAL_LINE))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = State.TopLevelContent
        } else if ((next = part.match(RE_ROUND_CLOSE))) {
          token = TokenType.Punctuation
          if (stack.at(-1) === State.AfterParenthesizedType) {
            stack.pop()
            state = State.AfterType
          } else if (
            isGenericArrowFunctionParameters &&
            stack.at(-1) === State.InsideMethodParameters
          ) {
            stack.pop()
            state = State.AfterMethodParameters
          } else {
            state = stack.pop() || State.TopLevelContent
          }
        } else if ((next = part.match(RE_CURLY_CLOSE))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
          state = State.AfterTypeAfterNewLine
        } else if ((next = part.match(RE_AMPERSAND))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_OPERATOR))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_ANYTHING_BUT_SEMICOLON_UNTIL_END))) {
          token = TokenType.Text
          state = State.AfterType
        } else {
          throw new Error('no')
        }
        break
      case State.AfterKeywordDeclare:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterKeywordDeclare
        } else if ((next = part.match(RE_KEYWORD_VARIABLE_DECLARATION))) {
          token = TokenType.Keyword
          state = State.AfterKeywordVariableDeclaration
        } else if ((next = part.match(RE_KEYWORD_INTERFACE))) {
          token = TokenType.Keyword
          state = State.AfterKeywordInterface
        } else if ((next = part.match(RE_KEYWORD_ENUM))) {
          token = TokenType.Keyword
          state = State.AfterKeywordEnum
        } else if ((next = part.match(RE_KEYWORD_CLASS))) {
          token = TokenType.Keyword
          state = State.AfterKeywordClass
        } else if ((next = part.match(RE_KEYWORD_FUNCTION))) {
          token = TokenType.Keyword
          state = State.AfterKeywordFunction
        } else if ((next = part.match(RE_KEYWORD_GLOBAL))) {
          token = TokenType.Type
          state = State.AfterDeclareGlobal
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.Type
          state = State.AfterVariableName
        } else {
          // `declare` used as an identifier, such as `declare(value)`.
          state = State.TopLevelContent
          continue
        }
        break

      case State.AfterDeclareGlobal:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterDeclareGlobal
        } else if ((next = part.match(RE_CURLY_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideDeclareGlobal
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else {
          part
          throw new Error('no')
        }
        break

      case State.InsideDeclareGlobal:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.InsideDeclareGlobal
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
          state = State.InsideDeclareGlobal
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_KEYWORD_INTERFACE))) {
          stack.push(State.InsideDeclareGlobal)
          token = TokenType.Keyword
          state = State.AfterKeywordInterface
        } else if ((next = part.match(RE_KEYWORD_FUNCTION))) {
          token = TokenType.Keyword
          state = State.AfterAmbientFunctionKeyword
        } else if ((next = part.match(RE_KEYWORD_VARIABLE_DECLARATION))) {
          token = TokenType.Keyword
          state = State.AfterKeywordVariableDeclaration
        } else if ((next = part.match(RE_KEYWORD_TYPE))) {
          stack.push(State.InsideDeclareGlobal)
          token = TokenType.Keyword
          state = State.AfterKeywordTypeDeclaration
        } else if ((next = part.match(RE_KEYWORD_ENUM))) {
          stack.push(State.InsideDeclareGlobal)
          token = TokenType.Keyword
          state = State.AfterKeywordEnum
        } else if ((next = part.match(RE_KEYWORD_CLASS))) {
          stack.push(State.InsideDeclareGlobal)
          token = TokenType.Keyword
          state = State.AfterKeywordClass
        } else if ((next = part.match(RE_CURLY_CLOSE))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else if ((next = part.match(RE_SEMICOLON))) {
          token = TokenType.Punctuation
          state = State.InsideDeclareGlobal
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = State.InsideDeclareGlobal
        } else {
          state = State.TopLevelContent
          continue
        }
        break

      case State.AfterAmbientFunctionKeyword:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterAmbientFunctionKeyword
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          stack.push(State.InsideDeclareGlobal)
          token = TokenType.FunctionName
          state = State.AfterMethodName
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else {
          throw new Error('no')
        }
        break

      case State.AfterKeywordEnum:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterKeywordEnum
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.Type
          state = State.AfterKeywordEnumAfterVariableName
        } else {
          throw new Error('no')
        }
        break
      case State.AfterKeywordEnumAfterVariableName:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterKeywordEnumAfterVariableName
        } else if ((next = part.match(RE_CURLY_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideEnum
        } else {
          throw new Error('no')
        }
        break
      case State.InsideEnum:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.InsideEnum
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = State.InsideEnumAfterVariableName
        } else if ((next = part.match(RE_CURLY_CLOSE))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
          state = State.InsideEnum
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_QUOTE_SINGLE))) {
          // Quoted member names, such as `'icons' = 'outline.icons'`.
          stack.push(State.InsideEnumAfterVariableName)
          token = TokenType.Punctuation
          state = State.InsideSingleQuoteString
        } else if ((next = part.match(RE_QUOTE_DOUBLE))) {
          stack.push(State.InsideEnumAfterVariableName)
          token = TokenType.Punctuation
          state = State.InsideDoubleQuoteString
        } else {
          throw new Error('no')
        }
        break
      case State.InsideEnumAfterVariableName:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.InsideEnumAfterVariableName
        } else if ((next = part.match(RE_EQUAL))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_COMMA))) {
          token = TokenType.Punctuation
          state = State.InsideEnum
        } else if ((next = part.match(RE_CURLY_CLOSE))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
          state = State.InsideEnumAfterVariableName
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else {
          part
          throw new Error('no')
        }
        break
      case State.InsideLineComment:
        if ((next = part.match(RE_ANYTHING_UNTIL_END))) {
          token = TokenType.Comment
          state = stack.pop() || State.TopLevelContent
        } else {
          throw new Error('no')
        }
        break
      case State.InsideBlockComment:
        if ((next = part.match(RE_BLOCK_COMMENT_END))) {
          token = TokenType.Comment
          state = stack.pop() || State.TopLevelContent
        } else if ((next = part.match(RE_BLOCK_COMMENT_CONTENT))) {
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_ANYTHING_UNTIL_END))) {
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else {
          throw new Error('no')
        }
        break
      case State.BeforePropertyAccess:
        if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = stack.pop() || State.TopLevelContent
        } else {
          throw new Error('no')
        }
        break
      case State.AfterKeywordClass:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterKeywordClass
        } else if ((next = part.match(RE_KEYWORD_EXTENDS))) {
          token = TokenType.KeywordModifier
          state = State.AfterKeywordClass
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.Class
          state = State.AfterKeywordClassAfterClassName
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_PUNCTUATION))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else {
          // `class` used as a property name, such as `{ class?: string }`.
          state = State.TopLevelContent
          continue
        }
        break
      case State.AfterKeywordClassAfterClassName:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterKeywordClassAfterClassName
        } else if ((next = part.match(RE_CURLY_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideClass
        } else if ((next = part.match(RE_KEYWORD_EXTENDS))) {
          token = TokenType.KeywordModifier
          state = State.AfterKeywordClass
        } else if ((next = part.match(RE_KEYWORD_IMPLEMENTS))) {
          token = TokenType.Keyword
          state = State.AfterKeywordClass
        } else if ((next = part.match(RE_DOT))) {
          token = TokenType.Punctuation
          state = State.AfterPropertyDot
        } else if ((next = part.match(RE_COMMA))) {
          token = TokenType.Punctuation
          state = State.AfterKeywordClass
        } else if ((next = part.match(RE_ROUND_OPEN))) {
          token = TokenType.Punctuation
          state = State.AfterKeywordClassAfterClassName
        } else if ((next = part.match(RE_ROUND_CLOSE))) {
          token = TokenType.Punctuation
          state = State.AfterKeywordClassAfterClassName
        } else if ((next = part.match(RE_QUOTE_DOUBLE))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideDoubleQuoteString
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.Class
          state = State.AfterKeywordClassAfterClassName
        } else if ((next = part.match(RE_ANGLE_OPEN))) {
          // Type parameters and type arguments, such as
          // `class A<T extends string | number> extends B<T, U> {`.
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideGeneric
        } else if ((next = part.match(RE_EQUAL))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_ANYTHING_UNTIL_END))) {
          token = TokenType.Text
          state = State.TopLevelContent
        } else {
          throw new Error('no')
        }
        break
      case State.InsideClass:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.InsideClass
        } else if ((next = part.match(RE_LINE_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideLineComment
        } else if ((next = part.match(RE_KEYWORD_CLASS_PROPERTY_MODIFIER))) {
          token = TokenType.StorageModifier
          state = State.InsideClass
        } else if ((next = part.match(RE_KEYWORD_CONSTRUCTOR))) {
          token = TokenType.Keyword
          state = State.AfterVariableName
        } else if ((next = part.match(RE_FUNCTION_CALL_NAME))) {
          token = TokenType.FunctionName
          state = State.AfterVariableName
        } else if ((next = part.match(RE_DECLARE))) {
          token = TokenType.KeywordModifier
          state = State.InsideClass
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = State.InsideClass
        } else if ((next = part.match(RE_COLON))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_CURLY_CLOSE))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else if ((next = part.match(RE_SEMICOLON))) {
          token = TokenType.Punctuation
          state = State.InsideClass
        } else if ((next = part.match(RE_EQUAL))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_SQUARE_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideClass
        } else if ((next = part.match(RE_SQUARE_CLOSE))) {
          token = TokenType.Punctuation
          state = State.InsideClass
        } else if ((next = part.match(RE_QUOTE_SINGLE))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideSingleQuoteString
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_VERTICAL_LINE))) {
          token = TokenType.Punctuation
          state = State.InsideClass
        } else if ((next = part.match(RE_ANGLE_OPEN))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_QUESTION_MARK_COLON))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_EXLAMATION_MARK_COLON))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_QUOTE_DOUBLE))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideDoubleQuoteString
        } else if ((next = part.match(RE_ROUND_OPEN))) {
          stack.push(State.AfterMethodParameters)
          token = TokenType.Punctuation
          state = State.InsideMethodParameters
        } else if ((next = part.match(RE_ANYTHING_UNTIL_END))) {
          token = TokenType.Text
          state = State.TopLevelContent
        } else if ((next = part.match(RE_ANYTHING_UNTIL_END))) {
          token = TokenType.Text
          state = State.TopLevelContent
        } else {
          part
          throw new Error('no')
        }
        break
      case State.InsideObjectDestructuring:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.InsideObjectDestructuring
        } else if ((next = part.match(RE_SQUARE_OPEN))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = State.InsideObjectDestructuringAfterValue
        } else if ((next = part.match(RE_QUOTE_DOUBLE))) {
          stack.push(State.InsideObjectDestructuringAfterValue)
          token = TokenType.Punctuation
          state = State.InsideDoubleQuoteString
        } else if ((next = part.match(RE_QUOTE_SINGLE))) {
          // Quoted keys, such as `const { 'a.b': value } = object`.
          stack.push(State.InsideObjectDestructuringAfterValue)
          token = TokenType.Punctuation
          state = State.InsideSingleQuoteString
        } else {
          throw new Error('no')
        }
        break
      case State.InsideObjectDestructuringAfterValue:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.InsideObjectDestructuringAfterValue
        } else if ((next = part.match(RE_CURLY_CLOSE))) {
          token = TokenType.Punctuation
          state = State.AfterKeywordVariableDeclaration
        } else if ((next = part.match(RE_COLON))) {
          token = TokenType.Punctuation
          state = State.InsideObjectDestructuringAfterValue
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = State.InsideObjectDestructuringAfterValue
        } else if ((next = part.match(RE_COMMA))) {
          token = TokenType.Punctuation
          state = State.InsideObjectDestructuringAfterComma
        } else if ((next = part.match(RE_PUNCTUATION))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_QUOTE_DOUBLE))) {
          token = TokenType.Punctuation
          state = State.InsideDoubleQuoteString
        } else if ((next = part.match(RE_QUOTE_SINGLE))) {
          token = TokenType.Punctuation
          state = State.InsideSingleQuoteString
        } else {
          throw new Error('no')
        }
        break
      case State.InsideObjectDestructuringAfterComma:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.InsideObjectDestructuringAfterComma
        } else if ((next = part.match(RE_KEYWORD_TYPE))) {
          token = TokenType.VariableName
          state = State.InsideObjectDestructuringAfterValue
        } else {
          state = State.TopLevelContent
          continue
        }
        break
      case State.AfterKeywordInterface:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterKeywordInterface
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.Type
          state = State.AfterInterfaceName
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_PUNCTUATION))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else {
          throw new Error('no')
        }
        break
      case State.AfterTypeObject:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
        } else if (
          (next = part.match(RE_VERTICAL_LINE)) ||
          (next = part.match(RE_AMPERSAND))
        ) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          token = TokenType.Comment
          stack.push(state)
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
        } else if (
          lineState.state === State.AfterTypeObject &&
          /^if\s*\(/.test(part) &&
          stack.every((entry) => entry === State.AfterType)
        ) {
          // A new if statement ends the type; discard any pending suffixes.
          stack = []
          isTypeAssertion = false
          state = State.TopLevelContent
          continue
        } else if (parenthesizedTypeDepth > 0) {
          // An object type inside a grouped type, such as `(T & {})`.
          state = State.AfterType
          continue
        } else {
          if (isTypeAssertion) {
            isTypeAssertion = false
          }
          state =
            stack.at(-1) === State.AfterParenthesizedType
              ? State.AfterType
              : stack.pop() || State.TopLevelContent
          continue
        }
        break
      case State.InsideTypeObject:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.InsideTypeObject
        } else if (isTypeAssertion && (next = part.match(RE_ARROW))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          token = TokenType.Comment
          state = State.InsideBlockComment
          stack.push(State.InsideTypeObject)
        } else if ((next = part.match(/^new\b(?=\s*<)/))) {
          token = TokenType.KeywordNew
          state = State.AfterMethodName
          stack.push(State.InsideTypeObject)
        } else if ((next = part.match(RE_GENERIC_FUNCTION_CALL_NAME))) {
          // Generic method signature, such as `request<T>(route: string): T`.
          token = TokenType.Function
          state = State.AfterMethodName
          stack.push(State.InsideTypeObject)
        } else if (
          !isPropertyParenthesizedType(part) &&
          ((next = part.match(RE_METHOD_NAME)) ||
            (next = part.match(RE_OPTIONAL_CALLBACK_NAME)))
        ) {
          token = TokenType.Function
          state = State.AfterMethodName
          stack.push(State.InsideTypeObject)
        } else if ((next = part.match(RE_KEYWORD_READONLY))) {
          token = TokenType.KeywordModifier
          state = State.InsideTypeObject
        } else if ((next = part.match(RE_KEYWORD_IN))) {
          token = TokenType.KeywordOperator
          state = State.InsideTypeObject
        } else if ((next = part.match(RE_MAPPED_TYPE_EXTENDS))) {
          token = TokenType.KeywordOperator
          state = State.InsideTypeObject
        } else if ((next = part.match(RE_MAPPED_TYPE_AS))) {
          token = TokenType.KeywordControl
          state = State.InsideTypeObject
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = State.InsideTypeObject
        } else if ((next = part.match(RE_CURLY_CLOSE))) {
          token = TokenType.Punctuation
          state = State.AfterTypeObject
        } else if ((next = part.match(RE_COLON_OPTIONAL))) {
          token = TokenType.Punctuation
          state = State.BeforeType
          stack.push(State.InsideTypeObject)
        } else if ((next = part.match(RE_COMMA))) {
          token = TokenType.Punctuation
          state = State.InsideTypeObject
        } else if ((next = part.match(RE_SEMICOLON))) {
          token = TokenType.Punctuation
          state = State.InsideTypeObject
        } else if ((next = part.match(RE_VERTICAL_LINE))) {
          token = TokenType.Punctuation
          state = State.BeforeType
          stack.push(State.InsideTypeObject)
        } else if ((next = part.match(RE_SQUARE_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideTypeObject
        } else if ((next = part.match(RE_SQUARE_CLOSE))) {
          token = TokenType.Punctuation
          state = State.InsideTypeObject
        } else if ((next = part.match(RE_PUNCTUATION))) {
          token = TokenType.Punctuation
          state = State.InsideTypeObject
        } else if ((next = part.match(RE_QUESTION_MARK))) {
          token = TokenType.Punctuation
          state = State.InsideTypeObject
        } else if ((next = part.match(RE_QUOTE_SINGLE))) {
          token = TokenType.Punctuation
          state = State.InsideSingleQuoteString
          stack.push(State.InsideTypeObject)
        } else if ((next = part.match(RE_QUOTE_DOUBLE))) {
          token = TokenType.Punctuation
          state = State.InsideDoubleQuoteString
          stack.push(State.InsideTypeObject)
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
          state = State.InsideTypeObject
        } else if ((next = part.match(RE_ANYTHING_UNTIL_END))) {
          token = TokenType.Text
          state = State.TopLevelContent
        } else {
          part
          throw new Error('no')
        }
        break
      case State.AfterMethodName:
        if ((next = part.match(RE_ROUND_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideMethodParameters
          // stack.push()
        } else if ((next = part.match(RE_ANGLE_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideGeneric
          stack.push(State.AfterMethodName)
        } else if ((next = part.match(RE_COLON_OPTIONAL))) {
          token = TokenType.Punctuation
          state = State.AfterMethodName
        } else if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterMethodName
        } else if ((next = part.match(RE_SPREAD))) {
          token = TokenType.Punctuation
          state = State.AfterMethodName
        } else {
          throw new Error('no')
        }
        break
      case State.InsideMethodParameters:
        if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = State.InsideMethodParametersAfterVariableName
        } else if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.InsideMethodParameters
        } else if ((next = part.match(RE_ROUND_CLOSE))) {
          token = TokenType.Punctuation
          state = State.AfterMethodParameters
        } else if (
          stack.includes(State.InsideTypeObject) &&
          (next = part.match(RE_CURLY_OPEN))
        ) {
          token = TokenType.Punctuation
          destructuredFunctionTypeParameterDepth++
          state = State.InsideMethodParameters
        } else if ((next = part.match(RE_CURLY_CLOSE))) {
          token = TokenType.Punctuation
          if (destructuredFunctionTypeParameterDepth > 0) {
            destructuredFunctionTypeParameterDepth--
            state = State.InsideMethodParameters
          } else if (
            isAsyncArrowFunctionParameters &&
            arrowFunctionParameterObjectDepth > 0
          ) {
            arrowFunctionParameterObjectDepth--
            isArrowFunctionParameterObjectType =
              arrowFunctionParameterObjectDepth === 0
            state = State.InsideMethodParameters
          } else {
            state = stack.pop() || State.TopLevelContent
          }
        } else if (
          isAsyncArrowFunctionParameters &&
          RE_TYPED_OBJECT_ARROW_FUNCTION_PARAMETER.test(part) &&
          (next = part.match(RE_CURLY_OPEN))
        ) {
          token = TokenType.Punctuation
          arrowFunctionParameterObjectDepth++
          state = State.InsideMethodParameters
        } else if ((next = part.match(RE_COLON))) {
          token = TokenType.Punctuation
          if (
            isAsyncArrowFunctionParameters &&
            isArrowFunctionParameterObjectType
          ) {
            stack.push(State.InsideMethodParameters)
            isArrowFunctionParameterObjectType = false
          }
          state = State.BeforeType
        } else if ((next = part.match(RE_QUESTION_MARK_COLON))) {
          // Optional destructured parameter, such as `({ timeout }?: Options) => void`.
          token = TokenType.Punctuation
          state = State.BeforeType
          stack.push(State.InsideMethodParameters)
        } else if ((next = part.match(RE_COMMA))) {
          token = TokenType.Punctuation
          isArrowFunctionParameterObjectType = false
          state = State.InsideMethodParameters
        } else if ((next = part.match(RE_VERTICAL_LINE))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_SPREAD))) {
          token = TokenType.Punctuation
          state = State.InsideMethodParameters
        } else if ((next = part.match(RE_SQUARE_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideMethodParameters
        } else if ((next = part.match(RE_SQUARE_CLOSE))) {
          token = TokenType.Punctuation
          state = State.InsideMethodParameters
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_LINE_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideLineComment
        } else if (
          isArrowFunctionParameters &&
          (next = part.match(RE_PARAMETER_DEFAULT_EQUAL))
        ) {
          token = TokenType.Punctuation
          hasArrowFunctionParameterDefaultValue = true
          state = State.InsideMethodParameterDefaultValue
        } else if ((next = part.match(RE_PUNCTUATION))) {
          token = TokenType.Punctuation
          state = State.InsideMethodParameters
        } else if ((next = part.match(RE_ANYTHING_UNTIL_END))) {
          token = TokenType.Text
          state = stack.pop() || State.TopLevelContent
        } else {
          part
          throw new Error('no')
        }
        break
      case State.BeforeArrowFunctionParameters:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.BeforeArrowFunctionParameters
        } else if ((next = part.match(RE_ROUND_OPEN))) {
          token = TokenType.Punctuation
          state = State.BeforeArrowFunctionParameters
        } else if ((next = part.match(RE_ARROW_FUNCTION_PARAMETER_NAME))) {
          token = TokenType.VariableName
          state = State.InsideMethodParametersAfterVariableName
        } else if ((next = part.match(RE_ROUND_CLOSE))) {
          token = TokenType.Punctuation
          state = State.AfterMethodParameters
        } else if (
          isAsyncArrowFunctionParameters &&
          RE_TYPED_OBJECT_ARROW_FUNCTION_PARAMETER.test(part)
        ) {
          state = State.InsideMethodParameters
          continue
        } else {
          hasArrowFunctionParameterDefaultValue = false
          isArrowFunctionParameters = false
          isGenericArrowFunctionParameters = false
          state = stack.pop() || State.TopLevelContent
          continue
        }
        break
      case State.InsideMethodParameterDefaultValue:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.InsideMethodParameterDefaultValue
        } else if ((next = part.match(RE_FUNCTION_CALL_NAME))) {
          token = TokenType.Function
          state = State.InsideMethodParameterDefaultValue
        } else if ((next = part.match(/^(?:true|false|null|undefined)\b/))) {
          token = TokenType.LanguageConstant
          state = State.InsideMethodParameterDefaultValue
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = State.InsideMethodParameterDefaultValue
        } else if ((next = part.match(RE_NUMERIC_2))) {
          token = TokenType.Numeric
          state = State.InsideMethodParameterDefaultValue
        } else if ((next = part.match(RE_COMMA))) {
          token = TokenType.Punctuation
          state = State.InsideMethodParameters
        } else if (
          isAsyncArrowFunctionParameters &&
          arrowFunctionParameterObjectDepth > 0 &&
          (next = part.match(RE_CURLY_CLOSE))
        ) {
          token = TokenType.Punctuation
          arrowFunctionParameterObjectDepth--
          isArrowFunctionParameterObjectType =
            arrowFunctionParameterObjectDepth === 0
          state = State.InsideMethodParameters
        } else if ((next = part.match(RE_ROUND_CLOSE))) {
          token = TokenType.Punctuation
          state = State.AfterMethodParameters
        } else if ((next = part.match(RE_QUOTE_SINGLE))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideSingleQuoteString
        } else if ((next = part.match(RE_QUOTE_DOUBLE))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideDoubleQuoteString
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_LINE_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideLineComment
        } else if ((next = part.match(RE_PUNCTUATION))) {
          token = TokenType.Punctuation
          state = State.InsideMethodParameterDefaultValue
        } else {
          throw new Error('no')
        }
        break
      case State.InsideMethodParametersAfterVariableName:
        if (
          (destructuredFunctionTypeParameterDepth > 0 ||
            arrowFunctionParameterObjectDepth > 0) &&
          (next = part.match(RE_WHITESPACE))
        ) {
          token = TokenType.Whitespace
          state = State.InsideMethodParametersAfterVariableName
        } else if (
          destructuredFunctionTypeParameterDepth > 0 &&
          (next = part.match(RE_COMMA))
        ) {
          token = TokenType.Punctuation
          state = State.InsideMethodParameters
        } else if (
          destructuredFunctionTypeParameterDepth > 0 &&
          (next = part.match(RE_CURLY_CLOSE))
        ) {
          token = TokenType.Punctuation
          destructuredFunctionTypeParameterDepth--
          hasDestructuredFunctionTypeParameterAnnotation =
            destructuredFunctionTypeParameterDepth === 0
          state = State.InsideMethodParameters
        } else if (
          isAsyncArrowFunctionParameters &&
          arrowFunctionParameterObjectDepth > 0 &&
          (next = part.match(RE_COMMA))
        ) {
          token = TokenType.Punctuation
          state = State.InsideMethodParameters
        } else if (
          isAsyncArrowFunctionParameters &&
          arrowFunctionParameterObjectDepth > 0 &&
          (next = part.match(RE_CURLY_CLOSE))
        ) {
          token = TokenType.Punctuation
          arrowFunctionParameterObjectDepth--
          isArrowFunctionParameterObjectType =
            arrowFunctionParameterObjectDepth === 0
          state = State.InsideMethodParameters
        } else if ((next = part.match(RE_COLON))) {
          token = TokenType.Punctuation
          state = State.BeforeType
          stack.push(State.InsideMethodParameters)
        } else if ((next = part.match(RE_QUESTION_MARK_COLON))) {
          token = TokenType.Punctuation
          state = State.BeforeType
          stack.push(State.InsideMethodParameters)
        } else if (
          isArrowFunctionParameters &&
          (next = part.match(RE_PARAMETER_DEFAULT_WHITESPACE))
        ) {
          token = TokenType.Whitespace
          state = State.InsideMethodParametersAfterVariableName
        } else if (
          isArrowFunctionParameters &&
          (next = part.match(RE_PARAMETER_DEFAULT_EQUAL))
        ) {
          token = TokenType.Punctuation
          hasArrowFunctionParameterDefaultValue = true
          state = State.InsideMethodParameterDefaultValue
        } else if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.InsideMethodParametersAfterVariableName
        } else if ((next = part.match(RE_COMMA))) {
          token = TokenType.Punctuation
          state = State.InsideMethodParameters
        } else if ((next = part.match(RE_ROUND_CLOSE))) {
          token = TokenType.Punctuation
          state = State.AfterMethodParameters
        } else if ((next = part.match(RE_ANYTHING_UNTIL_END))) {
          // Unknown syntax must not leave the rest of the file as parameters.
          token = TokenType.Text
          state = stack.pop() || State.TopLevelContent
        } else {
          throw new Error('no')
        }
        break
      case State.AfterMethodParameters:
        if ((next = part.match(RE_COLON))) {
          token = TokenType.Punctuation
          if (
            (hasArrowFunctionParameterDefaultValue ||
              isGenericArrowFunctionParameters ||
              isAsyncArrowFunctionParameters) &&
            part.includes('=>')
          ) {
            stack.push(State.AfterArrowFunctionReturnType)
          }
          state = State.BeforeType
        } else if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterMethodParameters
        } else if ((next = part.match(RE_ARROW))) {
          token = TokenType.Punctuation
          if (stack.at(-1) === State.AfterParenthesizedType) {
            state = State.BeforeType
          } else if (/^\s*\{/.test(part.slice(next[0].length))) {
            // A block-bodied arrow function has no return type to parse.
            state = stack.pop() || State.TopLevelContent
          } else if (
            hasArrowFunctionParameterDefaultValue ||
            isGenericArrowFunctionParameters
          ) {
            hasArrowFunctionParameterDefaultValue = false
            isArrowFunctionParameters = false
            isAsyncArrowFunctionParameters = false
            isGenericArrowFunctionParameters = false
            state = stack.pop() || State.TopLevelContent
          } else {
            // TODO depending on whether this is a type function
            // this can be either a type or a value
            if (
              isArrowFunctionParameters &&
              lineState.state === State.InsideMethodParameters &&
              stack.at(-1) === State.TopLevelContent &&
              /,\s*$/.test(line)
            ) {
              isMultilineArrowFunctionParameter = true
            }
            state = State.BeforeType
          }
        } else {
          // Tokenize the remaining code, such as a method body, normally.
          state = State.TopLevelContent
          continue
        }
        break
      case State.AfterPropertyDot:
      case State.AfterReturnObjectValuePropertyDot:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
        } else if ((next = part.match(RE_GENERIC_FUNCTION_CALL_NAME))) {
          token = TokenType.FunctionName
          state = State.BeforeGenericCallTypeArguments
        } else if ((next = part.match(RE_FUNCTION_CALL_NAME))) {
          token = TokenType.FunctionName
          state = State.TopLevelContent
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          // The parentheses around a spread do not enclose this property's value.
          state =
            (parenthesisDepth === 0 ||
              (state === State.AfterReturnObjectValuePropertyDot &&
                stack.at(-2) === State.InsideReturnObject)) &&
            stack.at(-1) === State.InsideReturnObjectValue
              ? stack.pop()
              : State.TopLevelContent
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideLineComment
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_PUNCTUATION))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_ANYTHING_UNTIL_END))) {
          token = TokenType.Text
          state = State.TopLevelContent
        } else {
          throw new Error('no')
        }
        break
      case State.BeforeGenericCallTypeArguments:
        if ((next = part.match(RE_ANGLE_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideGeneric
          stack.push(State.TopLevelContent)
        } else {
          throw new Error('no')
        }
        break
      case State.InsideBacktickString:
        if ((next = part.match(RE_QUOTE_BACKTICK))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else if ((next = part.match(RE_STRING_BACKTICK_QUOTE_CONTENT))) {
          token = TokenType.String
          state = State.InsideBacktickString
        } else if ((next = part.match(RE_DOLLAR_CURLY_OPEN))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
          stack.push(State.InsideBacktickString)
        } else if ((next = part.match(RE_ESCAPE))) {
          // A trailing backslash continues the template on the next line.
          token = TokenType.String
          state = State.InsideBacktickString
        } else if ((next = part.match(RE_DOLLAR))) {
          token = TokenType.String
          state = State.InsideBacktickString
        } else {
          throw new Error('no')
        }
        break
      case State.InsideEmbeddedBacktickString:
        if ((next = part.match(RE_QUOTE_BACKTICK))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
          embeddedLanguageEnd = index
          embeddedLanguageState = ''
        } else if ((next = part.match(RE_STRING_BACKTICK_QUOTE_CONTENT))) {
          token = TokenType.Embedded
          state = State.InsideEmbeddedBacktickString
          embeddedLanguageEnd = index + next[0].length
        } else if (
          (next = part.match(RE_ESCAPE)) ||
          (next = part.match(RE_DOLLAR))
        ) {
          // Interpolations such as `${nonce}` stay part of the embedded text.
          token = TokenType.Embedded
          state = State.InsideEmbeddedBacktickString
          embeddedLanguageEnd = index + next[0].length
        } else {
          throw new Error('no')
        }
        break
      case State.AfterInterfaceName:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterInterfaceName
        } else if ((next = part.match(RE_CURLY_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideTypeObject
        } else if ((next = part.match(RE_KEYWORD_EXTENDS))) {
          token = TokenType.KeywordModifier
          state = State.AfterInterfaceName
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.Type
          state = State.AfterInterfaceName
        } else if ((next = part.match(RE_ANGLE_OPEN))) {
          stack.push(State.AfterInterfaceName)
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_QUESTION_MARK_COLON))) {
          token = TokenType.Punctuation
          state = State.AfterInterfaceName
        } else if ((next = part.match(RE_ANGLE_CLOSE))) {
          token = TokenType.Punctuation
          state = State.AfterInterfaceName
        } else if ((next = part.match(/^[\[\]]/))) {
          // Array suffixes in type parameter constraints, such as `Args extends any[]`.
          token = TokenType.Punctuation
          state = State.AfterInterfaceName
        } else if (/^=\s*\[/.test(part) && (next = part.match(RE_EQUAL))) {
          // Tuple type parameter defaults, such as `interface Foo<Args = []>`.
          stack.push(State.AfterInterfaceName)
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_EQUAL))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_DOT))) {
          token = TokenType.Punctuation
          state = State.AfterPropertyDot
        } else if ((next = part.match(RE_VERTICAL_LINE))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_COLON))) {
          token = TokenType.Punctuation
          state = State.BeforeType
        } else if ((next = part.match(RE_COMMA))) {
          token = TokenType.Punctuation
          state = State.AfterInterfaceName
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_ANYTHING_UNTIL_END))) {
          token = TokenType.Text
          state = stack.pop() || State.TopLevelContent
        } else {
          part
          throw new Error('no')
        }
        break
      case State.InsideImportStructure:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.InsideImportStructure
        } else if ((next = part.match(RE_KEYWORD_AS))) {
          token = TokenType.KeywordControl
          state = State.InsideImportStructure
        } else if ((next = part.match(RE_CURLY_CLOSE))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_COMMA))) {
          token = TokenType.Punctuation
          state = State.InsideImportStructure
        } else if ((next = part.match(RE_KEYWORD_TYPE))) {
          token = TokenType.KeywordImport
          state = State.InsideImportStructure
        } else if ((next = part.match(RE_CURLY_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideImportStructure
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = State.InsideImportStructure
        } else if ((next = part.match(RE_STAR))) {
          token = TokenType.Punctuation
          state = State.InsideImportStructure
        } else if ((next = part.match(RE_QUOTE_DOUBLE))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideDoubleQuoteString
        } else if ((next = part.match(RE_QUOTE_SINGLE))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideSingleQuoteString
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_LINE_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideLineComment
        } else {
          throw new Error('no')
        }
        break
      case State.AfterKeywordImport:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterKeywordImport
        } else if ((next = part.match(RE_KEYWORD_TYPE))) {
          token = TokenType.KeywordImport
          state = State.AfterKeywordImport
        } else if ((next = part.match(RE_CURLY_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideImportStructure
        } else if ((next = part.match(RE_KEYWORD_FROM))) {
          token = TokenType.KeywordImport
          state = State.AfterKeywordImport
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = State.AfterKeywordImport
        } else if ((next = part.match(RE_STAR))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_QUOTE_DOUBLE))) {
          token = TokenType.Punctuation
          state = State.InsideDoubleQuoteString
        } else if ((next = part.match(RE_QUOTE_SINGLE))) {
          token = TokenType.Punctuation
          state = State.InsideSingleQuoteString
        } else if ((next = part.match(RE_ROUND_OPEN))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_DOT))) {
          token = TokenType.Punctuation
          state = State.AfterPropertyDot
        } else if ((next = part.match(RE_EQUAL))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_PUNCTUATION))) {
          token = TokenType.Punctuation
          state = State.AfterKeywordImport
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_LINE_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideLineComment
        } else {
          throw new Error('no')
        }
        break
      case State.AfterKeywordFunction:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterKeywordFunction
        } else if ((next = part.match(RE_ANGLE_OPEN))) {
          // Anonymous generic function, such as `function <T>(value: T)`.
          token = TokenType.Punctuation
          stack.push(State.AfterFunctionName)
          state = State.InsideGeneric
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.FunctionName
          state = State.AfterFunctionName
        } else if ((next = part.match(RE_PUNCTUATION))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
          state = State.AfterKeywordFunction
        } else {
          state = State.TopLevelContent
          continue
        }
        break
      case State.AfterFunctionName:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
        } else if (
          /^<\s*const\b/.test(part) &&
          (next = part.match(RE_ANGLE_OPEN))
        ) {
          // Const type parameters are not variable declarations.
          token = TokenType.Punctuation
          stack.push(State.AfterFunctionName)
          state = State.InsideGeneric
        } else if ((next = part.match(RE_ROUND_OPEN))) {
          token = TokenType.Punctuation
          functionParameterDepth = parenthesisDepth + 1
          functionParameterBraceDepth = 0
          state = State.TopLevelContent
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else {
          state = State.TopLevelContent
          continue
        }
        break
      case State.AfterKeywordInstanceOf:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterKeywordInstanceOf
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.Class
          state = State.TopLevelContent
        } else if ((next = part.match(RE_ROUND_OPEN))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else {
          throw new Error('no')
        }
        break
      case State.AfterKeywordNew:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterKeywordNew
        } else if ((next = part.match(RE_KEYWORD_NEW))) {
          token = TokenType.KeywordNew
          state = State.AfterKeywordNew
        } else if (
          line.slice(0, index).trim() === '' &&
          (next = part.match(RE_KEYWORD_VARIABLE_DECLARATION))
        ) {
          state = State.TopLevelContent
          continue
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.Class
          state = State.AfterConstructorCallee
        } else if ((next = part.match(RE_ROUND_OPEN))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_COLON))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_DOT))) {
          token = TokenType.Punctuation
          state = State.AfterPropertyDot
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
        } else if ((next = part.match(RE_ANGLE_OPEN))) {
          // Construct signature, such as `new <T>(...args: T[]): R`.
          token = TokenType.Punctuation
          stack.push(State.AfterMethodName)
          state = State.InsideGeneric
        } else {
          state = State.TopLevelContent
          continue
        }
        break
      case State.AfterConstructorCallee:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterConstructorCallee
        } else if ((next = part.match(RE_ANGLE_OPEN))) {
          stack.push(State.TopLevelContent)
          token = TokenType.Punctuation
          state = State.InsideGeneric
        } else if ((next = part.match(RE_DOT))) {
          token = TokenType.Punctuation
          state = State.AfterPropertyDot
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else {
          state = State.TopLevelContent
          continue
        }
        break
      case State.AfterKeywordTypeOf:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterKeywordTypeOf
        } else if ((next = part.match(RE_KEYWORD_IMPORT))) {
          const returnState = stack.pop()
          stack.push(
            returnState === State.BeforeType ? State.AfterType : returnState
          )
          token = TokenType.KeywordImport
          state = State.InsideTypeImport
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          const returnState = stack.pop()
          token = TokenType.VariableName
          if (
            isArrowFunctionParameters &&
            returnState === State.BeforeType &&
            stack.at(-1) === State.InsideMethodParameters
          ) {
            stack.pop()
            state = State.InsideMethodParameters
          } else {
            state = returnState || State.TopLevelContent
          }
        } else {
          throw new Error('no')
        }
        break
      case State.InsideTypeImport:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
        } else if ((next = part.match(RE_ROUND_OPEN))) {
          token = TokenType.Punctuation
        } else if ((next = part.match(RE_QUOTE_SINGLE))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideSingleQuoteString
        } else if ((next = part.match(RE_QUOTE_DOUBLE))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideDoubleQuoteString
        } else if ((next = part.match(RE_ROUND_CLOSE))) {
          token = TokenType.Punctuation
          state = State.AfterTypeImport
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
        } else {
          state = stack.pop() || State.AfterType
          continue
        }
        break
      case State.AfterTypeImport:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
        } else if ((next = part.match(RE_DOT))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.BeforePropertyAccess
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
        } else {
          state = stack.pop() || State.AfterType
          continue
        }
        break
      case State.AfterKeywordPropertyTypeOf:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterKeywordPropertyTypeOf
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = State.AfterPropertyTypeQuery
        } else {
          throw new Error('no')
        }
        break
      case State.AfterPropertyTypeQuery:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterPropertyTypeQuery
        } else if ((next = part.match(RE_DOT))) {
          token = TokenType.Punctuation
          state = State.AfterKeywordPropertyTypeOf
        } else if ((next = part.match(RE_SEMICOLON))) {
          stack.pop()
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else {
          throw new Error('no')
        }
        break
      case State.InsideObject:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.InsideObject
        } else if ((next = part.match(RE_SPREAD))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_OBJECT_METHOD_QUOTE_SINGLE))) {
          token = TokenType.Punctuation
          stack.push(State.AfterMethodName)
          state = State.InsideSingleQuoteString
        } else if ((next = part.match(RE_OBJECT_METHOD_QUOTE_DOUBLE))) {
          token = TokenType.Punctuation
          stack.push(State.AfterMethodName)
          state = State.InsideDoubleQuoteString
        } else if ((next = part.match(RE_OBJECT_PROPERTY_QUOTE_SINGLE))) {
          token = TokenType.Punctuation
          stack.push(state)
          state = State.InsideSingleQuoteString
        } else if ((next = part.match(RE_OBJECT_PROPERTY_QUOTE_DOUBLE))) {
          token = TokenType.Punctuation
          stack.push(state)
          state = State.InsideDoubleQuoteString
        } else if ((next = part.match(RE_KEYWORD_ASYNC))) {
          token = TokenType.KeywordModifier
          state = State.InsideObject
        } else if ((next = part.match(RE_FUNCTION_CALL_NAME))) {
          token = TokenType.FunctionName
          if (RE_METHOD_NAME.test(part)) {
            functionParameterDepth = parenthesisDepth + 1
            functionParameterBraceDepth = 0
            isObjectMethodParameters = true
          }
          state = State.TopLevelContent
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = State.InsideObject
        } else if ((next = part.match(RE_COLON))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_CURLY_OPEN))) {
          token = TokenType.Punctuation
          stack.push(state)
          state = State.InsideObject
        } else if ((next = part.match(RE_CURLY_CLOSE))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else if ((next = part.match(RE_PUNCTUATION))) {
          token = TokenType.Punctuation
          state = State.InsideObject
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
          state = State.InsideObject
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_ANYTHING_UNTIL_END))) {
          token = TokenType.Text
          state = State.InsideObject
        } else {
          throw new Error('no')
        }
        break
      case State.AfterKeywordReturn:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterKeywordReturn
        } else if ((next = part.match(RE_CURLY_OPEN))) {
          token = TokenType.Punctuation
          stack.push(State.TopLevelContent)
          state = State.InsideReturnObject
        } else if ((next = part.match(RE_SQUARE_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideReturnArray
        } else if ((next = part.match(RE_EMBEDDED_LANGUAGE_COMMENT))) {
          token = TokenType.Comment
          embeddedLanguageTag = next[1]
          state = State.AfterKeywordReturn
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_LINE_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideLineComment
        } else {
          state = State.TopLevelContent
          continue
        }
        break
      case State.InsideReturnArray:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.InsideReturnArray
        } else if ((next = part.match(RE_SPREAD))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_CURLY_OPEN))) {
          token = TokenType.Punctuation
          stack.push(State.InsideReturnArray)
          state = State.InsideReturnObject
        } else if ((next = part.match(RE_SQUARE_CLOSE))) {
          token = TokenType.Punctuation
          state = State.TopLevelContent
        } else if ((next = part.match(RE_COMMA))) {
          token = TokenType.Punctuation
          state = State.InsideReturnArray
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_LINE_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideLineComment
        } else {
          state = State.TopLevelContent
          continue
        }
        break
      case State.InsideReturnObject:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.InsideReturnObject
        } else if ((next = part.match(RE_QUOTE_SINGLE))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideSingleQuoteString
        } else if ((next = part.match(RE_KEYWORD_ASYNC))) {
          token = TokenType.KeywordModifier
          state = State.InsideReturnObject
        } else if ((next = part.match(RE_FUNCTION_CALL_NAME))) {
          token = TokenType.FunctionName
          state = State.TopLevelContent
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = State.InsideReturnObject
        } else if ((next = part.match(RE_COLON))) {
          token = TokenType.Punctuation
          state = State.InsideReturnObjectValue
        } else if ((next = part.match(RE_CURLY_OPEN))) {
          token = TokenType.Punctuation
          stack.push(state)
          state = State.InsideReturnObject
        } else if ((next = part.match(RE_CURLY_CLOSE))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else if ((next = part.match(RE_PUNCTUATION))) {
          token = TokenType.Punctuation
          state = State.InsideReturnObject
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
          state = State.InsideReturnObject
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if (
          (next = part.match(RE_AMPERSAND) || part.match(RE_EXCLAMATION_MARK))
        ) {
          token = TokenType.Punctuation
          state = State.InsideReturnObject
        } else if ((next = part.match(RE_QUESTION_MARK))) {
          token = TokenType.Punctuation
          state = State.InsideReturnObjectValue
        } else if ((next = part.match(RE_QUOTE_DOUBLE))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideDoubleQuoteString
        } else if ((next = part.match(RE_QUOTE_BACKTICK))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideBacktickString
        } else if ((next = part.match(RE_NUMERIC))) {
          token = TokenType.Numeric
          state = State.InsideReturnObject
        } else if ((next = part.match(RE_ANYTHING_UNTIL_END))) {
          // Recover from unsupported syntax one character at a time.
          next = [part[0]]
          token = TokenType.Punctuation
          state = State.InsideReturnObject
        } else {
          throw new Error('no')
        }
        break
      case State.InsideReturnObjectValue:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.InsideReturnObjectValue
        } else if ((next = part.match(RE_LINE_COMMENT))) {
          token = TokenType.Comment
          state = State.InsideReturnObjectValue
        } else if ((next = part.match(RE_EMBEDDED_LANGUAGE_COMMENT))) {
          token = TokenType.Comment
          embeddedLanguageTag = next[1]
          state = State.InsideReturnObjectValue
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_QUOTE_SINGLE))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideSingleQuoteString
        } else if ((next = part.match(RE_QUOTE_DOUBLE))) {
          stack.push(state)
          token = TokenType.Punctuation
          state = State.InsideDoubleQuoteString
        } else if ((next = part.match(RE_QUOTE_BACKTICK))) {
          stack.push(state)
          token = TokenType.Punctuation
          if (embeddedLanguageTag) {
            state = State.InsideEmbeddedBacktickString
            embeddedLanguage = embeddedLanguageTag
            embeddedLanguageState = embeddedLanguageTag
            embeddedLanguageStart = index + next[0].length
            embeddedLanguageEnd = line.length
          } else {
            state = State.InsideBacktickString
          }
        } else if ((next = part.match(RE_KEYWORD))) {
          switch (next[0]) {
            case 'true':
            case 'false':
            case 'null':
            case 'undefined':
              token = TokenType.LanguageConstant
              state = State.InsideReturnObjectValue
              break
            case 'new':
              token = TokenType.KeywordNew
              state = State.AfterKeywordNew
              break
            case 'this':
              token = TokenType.KeywordThis
              state = State.InsideReturnObjectValue
              break
            default:
              token = TokenType.Keyword
              state = State.InsideReturnObjectValue
              break
          }
        } else if ((next = part.match(RE_BUILTIN_CLASS))) {
          token = TokenType.Class
          state = State.InsideReturnObjectValue
        } else if ((next = part.match(RE_FUNCTION_CALL_NAME))) {
          token = TokenType.Function
          state = State.InsideReturnObjectValue
        } else if ((next = part.match(RE_VARIABLE_NAME))) {
          token = TokenType.VariableName
          state = State.InsideReturnObjectValue
        } else if ((next = part.match(RE_NUMERIC_2))) {
          token = TokenType.Numeric
          state = State.InsideReturnObjectValue
        } else if ((next = part.match(RE_REGEX))) {
          token = TokenType.Regex
          state = State.InsideReturnObjectValue
        } else if ((next = part.match(RE_SLASH))) {
          token = TokenType.Punctuation
          state = State.InsideReturnObjectValue
        } else if ((next = part.match(RE_COMMA))) {
          token = TokenType.Punctuation
          state = stack.includes(State.InsideReturnObjectValueArray)
            ? State.InsideReturnObjectValue
            : State.InsideReturnObject
        } else if ((next = part.match(RE_DOT))) {
          stack.push(State.InsideReturnObjectValue)
          token = TokenType.Punctuation
          state = State.AfterReturnObjectValuePropertyDot
        } else if ((next = part.match(RE_ANGLE_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideReturnObjectValue
        } else if ((next = part.match(RE_ANGLE_CLOSE))) {
          token = TokenType.Punctuation
          state = State.InsideReturnObjectValue
        } else if ((next = part.match(RE_CURLY_OPEN))) {
          token = TokenType.Punctuation
          stack.push(State.InsideReturnObjectValue)
          state = State.InsideReturnObject
        } else if ((next = part.match(RE_CURLY_CLOSE))) {
          token = TokenType.Punctuation
          state = stack.pop() || State.TopLevelContent
        } else if (
          !/<\s*$/.test(line.slice(0, index)) &&
          (next = part.match(RE_SQUARE_OPEN))
        ) {
          token = TokenType.Punctuation
          stack.push(State.InsideReturnObjectValueArray)
          state = State.InsideReturnObjectValue
        } else if (
          stack.includes(State.InsideReturnObjectValueArray) &&
          (next = part.match(RE_SQUARE_CLOSE))
        ) {
          token = TokenType.Punctuation
          const arrayIndex = stack.lastIndexOf(
            State.InsideReturnObjectValueArray
          )
          if (arrayIndex !== -1) {
            stack.splice(arrayIndex, 1)
          }
          state = State.InsideReturnObjectValue
        } else if ((next = part.match(RE_PUNCTUATION))) {
          token = TokenType.Punctuation
          state = State.InsideReturnObjectValue
        } else if ((next = part.match(RE_OPERATOR))) {
          token = TokenType.Punctuation
          state = State.InsideReturnObjectValue
        } else {
          next = [part[0]]
          token = TokenType.Punctuation
          state = State.InsideReturnObjectValue
        }
        break
      case State.AfterKeywordExport:
        if ((next = part.match(RE_WHITESPACE))) {
          token = TokenType.Whitespace
          state = State.AfterKeywordExport
        } else if ((next = part.match(RE_CURLY_OPEN))) {
          token = TokenType.Punctuation
          state = State.InsideImportStructure
        } else if ((next = part.match(RE_EXPORT_TYPE_LIST))) {
          token = TokenType.KeywordImport
          state = State.AfterKeywordImport
        } else if ((next = part.match(RE_BLOCK_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideBlockComment
        } else if ((next = part.match(RE_LINE_COMMENT_START))) {
          stack.push(state)
          token = TokenType.Comment
          state = State.InsideLineComment
        } else {
          state = State.TopLevelContent
          continue
        }
        break
      default:
        // Marker states can surface after a stack pop. Resume at the closest
        // regular state instead of failing for the rest of the file.
        if (
          state === State.AfterParenthesizedType ||
          state === State.TypeArgumentsMarker
        ) {
          state = State.AfterType
        } else if (state === State.InsideReturnObjectValueArray) {
          state = State.InsideReturnObjectValue
        } else if (state === State.TopLevelContent) {
          throw new Error('no')
        } else {
          state = State.TopLevelContent
        }
        continue
    }
    if (
      token === TokenType.Punctuation &&
      next[0] === '{' &&
      (objectDepth > 0 ||
        state === State.InsideObject ||
        state === State.InsideReturnObject ||
        (state === State.TopLevelContent && canStartObjectElement) ||
        (parenthesisDepth > 0 &&
          RE_OBJECT_ARGUMENT_START.test(line.slice(0, index))))
    ) {
      objectDepth++
    } else if (
      token === TokenType.Punctuation &&
      next[0] === '}' &&
      objectDepth > 0
    ) {
      objectDepth--
    }
    if (functionParameterDepth > 0 && token === TokenType.Punctuation) {
      if (next[0] === '{') {
        functionParameterBraceDepth++
        if (isObjectMethodParameters && /:\s*$/.test(line.slice(0, index))) {
          isObjectMethodTypeParameters = true
          objectMethodTypeObjectDepth++
        }
      } else if (next[0] === '}') {
        functionParameterBraceDepth = Math.max(
          0,
          functionParameterBraceDepth - 1
        )
        if (objectMethodTypeObjectDepth > 0) {
          objectMethodTypeObjectDepth--
        }
      }
    }
    if (token === TokenType.Punctuation && next[0] === '(') {
      parenthesisDepth++
    } else if (token === TokenType.Punctuation && next[0] === ')') {
      parenthesisDepth = Math.max(0, parenthesisDepth - 1)
      if (parenthesisDepth < functionParameterDepth) {
        functionParameterDepth = 0
        functionParameterBraceDepth = 0
        isObjectMethodParameters = false
        isObjectMethodTypeParameters = false
        objectMethodTypeObjectDepth = 0
      }
    }
    jsxFrame = jsxStack.at(-1)
    if (jsxFrame?.kind === 'expression' && token === TokenType.Punctuation) {
      if (next[0] === '{') {
        jsxFrame.depth++
      } else if (next[0] === '}') {
        if (jsxFrame.depth === 0) {
          state = jsxFrame.state
          stack = jsxFrame.stack
          jsxStack.pop()
        } else {
          jsxFrame.depth--
        }
      }
    }
    if (token === TokenType.Punctuation) {
      if (next[0] === '[') {
        squareBracketDepth++
      } else if (next[0] === ']') {
        squareBracketDepth = Math.max(0, squareBracketDepth - 1)
      }
      // The opening brace of an array element can be on a later line.
      canStartObjectElement =
        squareBracketDepth > 0 && (next[0] === '[' || next[0] === ',')
    } else if (token !== TokenType.Whitespace && token !== TokenType.Comment) {
      canStartObjectElement = false
    }
    const tokenLength = next[0].length
    index += tokenLength
    tokens.push(token, tokenLength)
  }
  if (
    state === State.InsideSingleQuoteString &&
    !/(?:^|[^\\])(?:\\\\)*\\$/.test(line)
  ) {
    // An ordinary string ends at a newline unless the newline is escaped.
    // Recover as if its closing quote had been present on this line.
    state = stack.pop() || State.TopLevelContent
  }
  if (
    state === State.AfterKeywordVariableDeclaration &&
    RE_BINDING_PATTERN_END.test(line)
  ) {
    state = State.TopLevelContent
  } else if (state === State.AfterType) {
    const insideClassIndex = stack.lastIndexOf(State.InsideClass)
    const insideTypeObjectIndex = stack.lastIndexOf(State.InsideTypeObject)
    const containerIndex = Math.max(insideClassIndex, insideTypeObjectIndex)
    const parenthesizedTypeIndex = stack.lastIndexOf(
      State.AfterParenthesizedType
    )
    if (containerIndex > parenthesizedTypeIndex) {
      state = stack[containerIndex]
      stack.length = containerIndex
    } else {
      if (isTypeAssertion) {
        while (stack.at(-1) === State.AfterType) {
          stack.pop()
        }
        isTypeAssertion = false
      }
      state = State.AfterTypeAfterNewLine
    }
  } else if (state === State.AfterPropertyTypeQuery) {
    stack.pop()
    state = stack.pop() || State.AfterTypeAfterNewLine
  } else if (state === State.BeforeType && RE_SIMPLE_TYPE_QUERY.test(line)) {
    state = State.AfterTypeAfterNewLine
  } else if (state === State.InsideLineComment) {
    state = stack.pop() || State.TopLevelContent
  }
  if (typeArgumentDepth > 0) {
    // Type arguments that did not close normally must not leak markers.
    stack = stack.filter((entry) => entry !== State.TypeArgumentsMarker)
  }
  if (isMultilineArrowFunctionParameter) {
    stack.push(State.TopLevelContent)
    state = State.InsideMethodParameters
  }
  tokens = highlightNamedArrowFunctionTypes(line, tokens)
  return {
    jsx,
    jsxStack,
    embeddedLanguage,
    embeddedLanguageEnd,
    embeddedLanguageStart,
    embeddedLanguageState,
    functionParameterDepth,
    functionParameterBraceDepth,
    isObjectMethodParameters,
    isObjectMethodTypeParameters,
    objectMethodTypeObjectDepth,
    hasArrowFunctionParameterDefaultValue,
    isArrowFunctionParameters,
    isAsyncArrowFunctionParameters,
    arrowFunctionParameterObjectDepth,
    destructuredFunctionTypeParameterDepth,
    hasDestructuredFunctionTypeParameterAnnotation,
    isArrowFunctionParameterObjectType,
    isGenericArrowFunctionParameters,
    isFunctionTypeAlias,
    isReadonlyTupleType,
    isTypeAssertion,
    objectDepth,
    squareBracketDepth,
    canStartObjectElement,
    parenthesisDepth,
    state,
    stack,
    tokens,
  }
}
