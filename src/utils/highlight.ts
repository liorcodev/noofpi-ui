export type TokenType =
  | "key"
  | "string"
  | "number"
  | "boolean"
  | "null"
  | "keyword"
  | "comment"
  | "function"
  | "type"
  | "variable"
  | "flag";

export interface Token {
  text: string;
  type?: TokenType;
}

export type HighlightLanguage = "json" | "ts" | "bash";

const LANGUAGES: Record<string, HighlightLanguage> = {
  json: "json",
  ts: "ts",
  tsx: "ts",
  typescript: "ts",
  js: "ts",
  jsx: "ts",
  javascript: "ts",
  mjs: "ts",
  bash: "bash",
  sh: "bash",
  shell: "bash",
  zsh: "bash",
};

/** The highlighter a language name stands for (`"tsx"` is `"ts"`, `"sh"` is `"bash"`), if there is one */
export const resolveLanguage = (name?: string) =>
  name ? LANGUAGES[name.trim().toLowerCase()] : undefined;

const TS_KEYWORDS = new Set([
  "abstract",
  "as",
  "async",
  "await",
  "break",
  "case",
  "catch",
  "class",
  "const",
  "continue",
  "debugger",
  "declare",
  "default",
  "delete",
  "do",
  "else",
  "enum",
  "export",
  "extends",
  "finally",
  "for",
  "from",
  "function",
  "if",
  "implements",
  "import",
  "in",
  "instanceof",
  "interface",
  "keyof",
  "let",
  "namespace",
  "new",
  "override",
  "private",
  "protected",
  "public",
  "readonly",
  "return",
  "satisfies",
  "static",
  "super",
  "switch",
  "this",
  "throw",
  "try",
  "typeof",
  "var",
  "void",
  "while",
  "with",
  "yield",
]);

// Lowercase names of the built-in types, which are colored like the capitalized ones
const TS_BUILTIN_TYPES = new Set([
  "any",
  "bigint",
  "boolean",
  "never",
  "number",
  "object",
  "string",
  "symbol",
  "unknown",
]);

// Words after which the next word is a command again
const BASH_COMMAND_KEYWORDS = new Set([
  "if",
  "then",
  "else",
  "elif",
  "while",
  "until",
  "do",
  "time",
]);
const BASH_KEYWORDS = new Set([
  ...BASH_COMMAND_KEYWORDS,
  "case",
  "declare",
  "done",
  "esac",
  "exit",
  "export",
  "fi",
  "for",
  "function",
  "in",
  "local",
  "readonly",
  "return",
  "select",
  "unset",
]);
// Commands that run the command after them
const BASH_PREFIXES = new Set(["sudo", "exec", "nohup", "env", "xargs"]);

// A string and whether a colon follows it (a key), a number, or a literal
const JSON_TOKEN =
  /("(?:\\.|[^"\\\n])*"?)(\s*:)?|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?|\b(?:true|false|null)\b/g;

const TS_TOKEN =
  /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`(?:\\[\s\S]|[^`\\])*`?)|(0[xX][\da-fA-F_]+n?|\d[\d_]*(?:\.\d[\d_]*)?(?:[eE][+-]?\d+)?n?)|([A-Za-z_$][\w$]*)/g;

const BASH_TOKEN =
  /(#[^\n]*)|("(?:\\[\s\S]|[^"\\])*"?|'[^']*'?)|(\$\{[^}]*\}?|\$[A-Za-z_]\w*|\$[0-9@#?$!*-])|(--?[A-Za-z][\w-]*)|([A-Za-z_][\w.-]*=?)|(\d+)|(\$\(|\|\||&&|[|;(\n])/g;

function pushPlain(tokens: Token[], text: string) {
  if (text) tokens.push({ text });
}

function json(source: string): Token[] {
  const tokens: Token[] = [];
  let last = 0;
  for (const match of source.matchAll(JSON_TOKEN)) {
    const [text, string, colon] = match;
    pushPlain(tokens, source.slice(last, match.index));
    if (string) {
      tokens.push({ text: string, type: colon ? "key" : "string" });
      pushPlain(tokens, colon ?? "");
    } else {
      tokens.push({
        text,
        type:
          text === "null"
            ? "null"
            : text === "true" || text === "false"
              ? "boolean"
              : "number",
      });
    }
    last = match.index + text.length;
  }
  pushPlain(tokens, source.slice(last));
  return tokens;
}

function ts(source: string): Token[] {
  const tokens: Token[] = [];
  let last = 0;
  for (const match of source.matchAll(TS_TOKEN)) {
    const [text, comment, string, number, word] = match;
    const end = match.index + text.length;
    pushPlain(tokens, source.slice(last, match.index));
    last = end;
    if (comment) tokens.push({ text, type: "comment" });
    else if (string) tokens.push({ text, type: "string" });
    else if (number) tokens.push({ text, type: "number" });
    else if (word) {
      const rest = source.slice(end, end + 40);
      let type: TokenType | undefined;
      if (word === "true" || word === "false") type = "boolean";
      else if (word === "null" || word === "undefined") type = "null";
      else if (TS_KEYWORDS.has(word)) type = "keyword";
      else if (word === "type" && /^\s+[A-Za-z_$]/.test(rest)) type = "keyword";
      else if (/^[A-Z]/.test(word) || TS_BUILTIN_TYPES.has(word)) type = "type";
      else if (/^\s*\(/.test(rest)) type = "function";
      tokens.push({ text, type });
    }
  }
  pushPlain(tokens, source.slice(last));
  return tokens;
}

function bash(source: string): Token[] {
  const tokens: Token[] = [];
  let last = 0;
  let command = true;
  // The value of `NAME=value` is not a command
  let value = false;
  for (const match of source.matchAll(BASH_TOKEN)) {
    const [text, comment, string, variable, flag, word, number, operator] =
      match;
    const before = source[match.index - 1];
    const atWord = before === undefined || /\s/.test(before);
    pushPlain(tokens, source.slice(last, match.index));
    last = match.index + text.length;

    if (comment && !atWord) {
      tokens.push({ text });
    } else if (comment) {
      tokens.push({ text, type: "comment" });
    } else if (operator) {
      tokens.push({ text });
      // A backslash before a line break continues the command
      command = operator !== "\n" || before !== "\\";
      value = false;
    } else if (word && !value && command && word.endsWith("=")) {
      tokens.push({ text, type: "variable" });
      value = true;
    } else if (word) {
      const name = word.replace(/=$/, "");
      let type: TokenType | undefined;
      if (BASH_KEYWORDS.has(word)) {
        type = "keyword";
        command = BASH_COMMAND_KEYWORDS.has(word);
      } else if (command && !value) {
        type = "function";
        command = BASH_PREFIXES.has(name);
      } else {
        command = value ? command : false;
      }
      value = false;
      tokens.push({ text, type });
    } else {
      const type: TokenType | undefined = string
        ? "string"
        : variable
          ? "variable"
          : flag && atWord
            ? "flag"
            : number
              ? "number"
              : undefined;
      tokens.push({ text, type });
      command = value ? command : false;
      value = false;
    }
  }
  pushPlain(tokens, source.slice(last));
  return tokens;
}

const HIGHLIGHTERS: Record<HighlightLanguage, (source: string) => Token[]> = {
  json,
  ts,
  bash,
};

/** The source cut into lines of tokens. Without a language the lines are plain text */
export function highlightLines(
  source: string,
  language?: HighlightLanguage,
): Token[][] {
  const tokens = language ? HIGHLIGHTERS[language](source) : [{ text: source }];
  const lines: Token[][] = [[]];
  for (const token of tokens) {
    token.text.split("\n").forEach((part, index) => {
      if (index > 0) lines.push([]);
      if (part) lines[lines.length - 1]!.push({ text: part, type: token.type });
    });
  }
  return lines;
}
